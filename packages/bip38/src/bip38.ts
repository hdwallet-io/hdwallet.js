// SPDX-License-Identifier: MIT

import { randomBytes } from '@noble/hashes/utils';

import type { Cryptocurrency } from '@hdwallet/core/cryptocurrencies';
import { P2PKHAddress } from '@hdwallet/core/addresses';
import { SLIP10Secp256k1PrivateKey, SLIP10Secp256k1PublicKey } from '@hdwallet/core/eccs';
import { encode, decode, checkEncode, checkDecode } from '@hdwallet/core/libs/base58';
import { doubleSha256, getChecksum } from '@hdwallet/core/crypto';
import { bytesToInteger, bytesToString, concatBytes, equalBytes, getBytes, integerToBytes } from '@hdwallet/core/utils';

import { scrypt, scryptAsync, aesEncrypt, aesDecrypt, xorBytes, ScryptOptions } from './crypto.js';
import {
  NP,
  NO_EC_MULTIPLIED_PRIVATE_KEY_PREFIX,
  EC_MULTIPLIED_PRIVATE_KEY_PREFIX,
  NO_EC_MULTIPLIED_WIF_FLAG,
  NO_EC_MULTIPLIED_WIF_COMPRESSED_FLAG,
  MAGIC_LOT_AND_SEQUENCE,
  MAGIC_NO_LOT_AND_SEQUENCE,
  MAGIC_LOT_AND_SEQUENCE_UNCOMPRESSED_FLAG,
  MAGIC_LOT_AND_SEQUENCE_COMPRESSED_FLAG,
  MAGIC_NO_LOT_AND_SEQUENCE_UNCOMPRESSED_FLAG,
  MAGIC_NO_LOT_AND_SEQUENCE_COMPRESSED_FLAG,
  CONFIRMATION_CODE_PREFIX,
  WIF_TYPES,
  FLAGS,
  SCRYPT_N,
  SCRYPT_R,
  SCRYPT_P
} from './consts.js';
import { BIP38Error, CryptocurrencyError, NetworkError, PassphraseError, WIFError } from './exceptions.js';
import {
  WIFType,
  PublicKeyType,
  ScryptCostOptions,
  IntermediateCodeOptions,
  EncryptOptions,
  CreateNewEncryptedWIFOptions,
  CreateNewEncryptedWIFResult,
  ConfirmCodeOptions,
  ConfirmCodeResult,
  DecryptOptions,
  DecryptResult
} from './interfaces.js';

const BITCOIN_ALPHABET: string = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';

/** The light scrypt cost BIP38 uses on the pass point. */
const PASS_POINT_SCRYPT: ScryptOptions = { N: 1024, r: 1, p: 1 };

/** Everything an operation needs from its expensive passphrase scrypt, and how it finishes with the derived key. */
interface PassphraseStep<T> {
  password: Uint8Array;
  salt: Uint8Array;
  length: number;
  finish: (key: Uint8Array) => T;
}

function normalize(passphrase: string): Uint8Array {
  return new TextEncoder().encode(passphrase.normalize('NFC'));
}

function cost(options?: ScryptCostOptions): ScryptOptions {
  return {
    N: options?.N ?? SCRYPT_N, r: options?.r ?? SCRYPT_R, p: options?.p ?? SCRYPT_P, onProgress: options?.onProgress
  };
}

function runSync<T>(step: PassphraseStep<T>, options?: ScryptCostOptions): T {
  return step.finish(scrypt(step.password, step.salt, step.length, cost(options)));
}

async function runAsync<T>(step: PassphraseStep<T>, options?: ScryptCostOptions): Promise<T> {
  return step.finish(await scryptAsync(step.password, step.salt, step.length, cost(options)));
}

function lotAndSequenceOf(lotAndSequence: Uint8Array | null): { lot: number | null; sequence: number | null } {
  if (!lotAndSequence) return { lot: null, sequence: null };
  const value = Number(bytesToInteger(lotAndSequence));
  const sequence = value % 4096;
  return { lot: (value - sequence) / 4096, sequence };
}

function isValidScalar(value: Uint8Array): boolean {
  const integer = bytesToInteger(value);
  return integer > 0n && integer < NP;
}

/**
 * BIP38: passphrase-protected private keys.
 *
 * Encrypts and decrypts Wallet Import Format (WIF) keys with a passphrase, and creates
 * EC-multiplied keys from an intermediate code, for any secp256k1 cryptocurrency of
 * `@hdwallet/core` that supports BIP38 (Bitcoin, Litecoin, Dogecoin, Bismuth, ...).
 *
 * The passphrase step runs scrypt with N=16384, r=8, p=8 and takes about a second, so the
 * methods that use it return a Promise that does not block a browser page; the `*Sync`
 * variants block until done.
 *
 * @example
 * const bip38 = new BIP38(Bitcoin, 'mainnet');
 * await bip38.encrypt('5KN7MzqK5wt2TP1fQCYyHBtDrXdJuXbUzm4A9rKAteGu3Qi5CVR', 'TestingOneTwoThree');
 * // '6PRVWUbkzzsbcVac2qwfssoUJAN1Xhrg6bNk8J7Nzm5H7kxEbn2Nh2ZoGg'
 */
export class BIP38 {

  readonly cryptocurrency: typeof Cryptocurrency;
  readonly networks: string[];
  readonly network: string;
  readonly alphabet: string;

  /**
   * @param cryptocurrency - A cryptocurrency class of `@hdwallet/core`, e.g. `Bitcoin`.
   * @param network - The network name. (default: `'mainnet'`)
   * @throws {CryptocurrencyError} If the cryptocurrency does not support BIP38.
   * @throws {NetworkError} If the network is not one of the cryptocurrency's networks.
   */
  constructor(cryptocurrency: typeof Cryptocurrency, network: string = 'mainnet') {
    if (typeof cryptocurrency !== 'function' || typeof cryptocurrency.NETWORKS?.getNetworks !== 'function') {
      throw new CryptocurrencyError('Invalid cryptocurrency class', {
        expected: 'a cryptocurrency class of @hdwallet/core', got: typeof cryptocurrency
      });
    }
    if (!cryptocurrency.SUPPORT_BIP38) {
      throw new CryptocurrencyError(`${cryptocurrency.NAME} does not support BIP38`, {
        detail: 'BIP38 needs a secp256k1 cryptocurrency with a Wallet Import Format (WIF)'
      });
    }
    this.cryptocurrency = cryptocurrency;
    this.networks = cryptocurrency.NETWORKS.getNetworks();
    this.network = this.checkNetwork(network);
    this.alphabet = (cryptocurrency.PARAMS as any)?.ALPHABET ?? BITCOIN_ALPHABET;
  }

  // Intermediate code

  /**
   * Creates an intermediate code (`passphrase...`) that lets someone else create EC-multiplied
   * encrypted keys for this passphrase, without knowing it.
   *
   * @param passphrase - The passphrase.
   * @param options - Optional lot (100000-999999) and sequence (0-4095), owner salt (8 bytes,
   * or 4 with lot and sequence; random by default) and scrypt cost.
   * @returns The intermediate code.
   *
   * @example
   * await BIP38.intermediateCode('TestingOneTwoThree', { lot: 199999, sequence: 1, ownerSalt: '75ed1cdeb254cb38' });
   * // 'passphraseb7ruSN4At4Rb8hPTNcAVezfsjonvUs4Qo3xSp1fBFsFPvVGSbpP2WTJMhw3mVZ'
   */
  static intermediateCode(passphrase: string, options?: IntermediateCodeOptions): Promise<string> {
    return runAsync(BIP38.intermediateCodeStep(passphrase, options), options);
  }

  /** Blocking variant of {@link BIP38.intermediateCode}. */
  static intermediateCodeSync(passphrase: string, options?: IntermediateCodeOptions): string {
    return runSync(BIP38.intermediateCodeStep(passphrase, options), options);
  }

  private static intermediateCodeStep(passphrase: string, options?: IntermediateCodeOptions): PassphraseStep<string> {
    const ownerSalt: Uint8Array = options?.ownerSalt ? getBytes(options.ownerSalt) : randomBytes(8);
    const lot = options?.lot ?? null;
    const sequence = options?.sequence ?? null;

    if (![4, 8].includes(ownerSalt.length)) {
      throw new BIP38Error('Invalid owner salt length', { expected: [8, 16], got: bytesToString(ownerSalt).length });
    }
    if (ownerSalt.length === 4 && (lot === null || sequence === null)) {
      throw new BIP38Error('Invalid owner salt length for non lot/sequence', { expected: 16, got: bytesToString(ownerSalt).length });
    }
    if ((lot !== null) !== (sequence !== null)) {
      throw new BIP38Error('Both lot & sequence are required', { detail: `got: (lot ${lot}) & (sequence ${sequence})` });
    }

    let salt: Uint8Array;
    let ownerEntropy: Uint8Array;
    let magic: Uint8Array;
    let toPassFactor: (key: Uint8Array) => Uint8Array;
    if (lot !== null && sequence !== null) {
      if (!Number.isInteger(lot) || lot < 100000 || lot > 999999) {
        throw new BIP38Error('Invalid lot', { expected: '100000 <= lot <= 999999', got: lot });
      }
      if (!Number.isInteger(sequence) || sequence < 0 || sequence > 4095) {
        throw new BIP38Error('Invalid sequence', { expected: '0 <= sequence <= 4095', got: sequence });
      }
      salt = ownerSalt.slice(0, 4);
      ownerEntropy = concatBytes(salt, integerToBytes(lot * 4096 + sequence, 4));
      magic = integerToBytes(MAGIC_LOT_AND_SEQUENCE, 8);
      toPassFactor = (preFactor) => doubleSha256(concatBytes(preFactor, ownerEntropy));
    } else {
      salt = ownerSalt;
      ownerEntropy = ownerSalt;
      magic = integerToBytes(MAGIC_NO_LOT_AND_SEQUENCE, 8);
      toPassFactor = (preFactor) => preFactor;
    }

    return {
      password: normalize(passphrase), salt, length: 32,
      finish: (key) => {
        const passPoint = SLIP10Secp256k1PrivateKey.fromBytes(toPassFactor(key)).getPublicKey().getRawCompressed();
        return checkEncode(concatBytes(magic, ownerEntropy, passPoint));
      }
    };
  }

  // Encrypt (no EC multiply)

  /**
   * Encrypts a WIF key with a passphrase (BIP38 without EC multiply).
   *
   * @param wif - The WIF key, compressed or uncompressed.
   * @param passphrase - The passphrase.
   * @param options - Optional network (defaults to the instance's) and scrypt cost.
   * @returns The encrypted WIF (`6P...`).
   * @throws {NetworkError} If the network is unknown.
   * @throws {WIFError} If the WIF is invalid for this cryptocurrency and network.
   *
   * @example
   * await new BIP38(Bitcoin).encrypt('L44B5gGEpqEDRS9vVPz7QT35jcBG2r3CZwSwQ4fCewXAhAhqGVpP', 'TestingOneTwoThree');
   * // '6PYNKZ1EAgYgmQfmNVamxyXVWHzK5s6DGhwP4J5o44cvXdoY7sRzhtpUeo'
   */
  encrypt(wif: string, passphrase: string, options?: EncryptOptions): Promise<string> {
    return runAsync(this.encryptStep(wif, passphrase, options), options);
  }

  /** Blocking variant of {@link BIP38.encrypt}. */
  encryptSync(wif: string, passphrase: string, options?: EncryptOptions): string {
    return runSync(this.encryptStep(wif, passphrase, options), options);
  }

  private encryptStep(wif: string, passphrase: string, options?: EncryptOptions): PassphraseStep<string> {
    const network = this.checkNetwork(options?.network);
    const [privateKey, wifType] = this.decodeWIF(wif, network);
    const compressed = wifType === 'wif-compressed';
    const flag = integerToBytes(compressed ? NO_EC_MULTIPLIED_WIF_COMPRESSED_FLAG : NO_EC_MULTIPLIED_WIF_FLAG, 1);
    const publicKey = SLIP10Secp256k1PrivateKey.fromBytes(privateKey).getPublicKey();
    const address = this.address(publicKey, compressed ? 'compressed' : 'uncompressed', network);
    const addressHash = getChecksum(new TextEncoder().encode(address));

    return {
      password: normalize(passphrase), salt: addressHash, length: 64,
      finish: (key) => {
        const derivedHalf1 = key.slice(0, 32);
        const derivedHalf2 = key.slice(32, 64);
        const encryptedHalf1 = aesEncrypt(derivedHalf2, xorBytes(privateKey.slice(0, 16), derivedHalf1.slice(0, 16)));
        const encryptedHalf2 = aesEncrypt(derivedHalf2, xorBytes(privateKey.slice(16, 32), derivedHalf1.slice(16, 32)));
        const encryptedPrivateKey = concatBytes(
          integerToBytes(NO_EC_MULTIPLIED_PRIVATE_KEY_PREFIX, 2), flag, addressHash, encryptedHalf1, encryptedHalf2
        );
        return encode(concatBytes(encryptedPrivateKey, getChecksum(encryptedPrivateKey)));
      }
    };
  }

  // Create new encrypted WIF (EC multiply)

  /**
   * Creates a new EC-multiplied encrypted WIF from an intermediate code, with its confirmation code.
   * Needs no passphrase, so it is fast and synchronous.
   *
   * @param intermediatePassphrase - The intermediate code (`passphrase...`) from {@link BIP38.intermediateCode}.
   * @param wifType - `'wif'` (uncompressed) or `'wif-compressed'`. (default: `'wif'`)
   * @param options - Optional 24-byte seed (random by default) and network.
   * @returns The encrypted WIF, confirmation code, public key, seed, public key type and address.
   * @throws {PassphraseError} If the intermediate code is invalid.
   * @throws {WIFError} If the WIF type is unknown.
   */
  createNewEncryptedWIF(
    intermediatePassphrase: string, wifType: WIFType = 'wif', options?: CreateNewEncryptedWIFOptions
  ): CreateNewEncryptedWIFResult {
    const network = this.checkNetwork(options?.network);
    const seed: Uint8Array = options?.seed ? getBytes(options.seed) : randomBytes(24);

    let decoded: Uint8Array;
    try {
      decoded = checkDecode(intermediatePassphrase);
    } catch {
      throw new PassphraseError('Invalid intermediate passphrase');
    }
    if (decoded.length !== 49) {
      throw new PassphraseError('Invalid intermediate passphrase length', { expected: 49, got: decoded.length });
    }
    const magic = decoded.slice(0, 8);
    const ownerEntropy = decoded.slice(8, 16);
    const passPoint = decoded.slice(16);

    if (!WIF_TYPES.includes(wifType)) {
      throw new WIFError('Invalid wif type', { expected: WIF_TYPES, got: wifType });
    }
    const publicKeyType: PublicKeyType = wifType === 'wif' ? 'uncompressed' : 'compressed';

    let flag: Uint8Array;
    if (equalBytes(magic, integerToBytes(MAGIC_LOT_AND_SEQUENCE, 8))) {
      flag = integerToBytes(publicKeyType === 'uncompressed'
        ? MAGIC_LOT_AND_SEQUENCE_UNCOMPRESSED_FLAG : MAGIC_LOT_AND_SEQUENCE_COMPRESSED_FLAG, 1);
    } else if (equalBytes(magic, integerToBytes(MAGIC_NO_LOT_AND_SEQUENCE, 8))) {
      flag = integerToBytes(publicKeyType === 'uncompressed'
        ? MAGIC_NO_LOT_AND_SEQUENCE_UNCOMPRESSED_FLAG : MAGIC_NO_LOT_AND_SEQUENCE_COMPRESSED_FLAG, 1);
    } else {
      throw new BIP38Error('Invalid magic', {
        expected: [
          bytesToString(integerToBytes(MAGIC_LOT_AND_SEQUENCE, 8)), bytesToString(integerToBytes(MAGIC_NO_LOT_AND_SEQUENCE, 8))
        ],
        got: bytesToString(magic)
      });
    }

    const factorB = doubleSha256(seed);
    if (!isValidScalar(factorB)) {
      throw new BIP38Error('Invalid EC encrypted WIF (Wallet Import Format)');
    }
    const publicKey = SLIP10Secp256k1PublicKey.fromPoint(
      SLIP10Secp256k1PublicKey.fromBytes(passPoint).getPoint().multiply(bytesToInteger(factorB))
    );
    const address = this.address(publicKey, publicKeyType, network);
    const addressHash = getChecksum(new TextEncoder().encode(address));
    const scryptHash = scrypt(passPoint, concatBytes(addressHash, ownerEntropy), 64, PASS_POINT_SCRYPT);
    const derivedHalf1 = scryptHash.slice(0, 16);
    const derivedHalf2 = scryptHash.slice(16, 32);
    const key = scryptHash.slice(32);

    const encryptedHalf1 = aesEncrypt(key, xorBytes(seed.slice(0, 16), derivedHalf1));
    const encryptedHalf2 = aesEncrypt(key, xorBytes(concatBytes(encryptedHalf1.slice(8), seed.slice(16)), derivedHalf2));
    const encryptedWIF = checkEncode(concatBytes(
      integerToBytes(EC_MULTIPLIED_PRIVATE_KEY_PREFIX, 2), flag, addressHash, ownerEntropy, encryptedHalf1.slice(0, 8), encryptedHalf2
    ));

    const pointB = SLIP10Secp256k1PrivateKey.fromBytes(factorB).getPublicKey().getRawCompressed();
    const pointBPrefix = integerToBytes((scryptHash[63] & 1) ^ pointB[0], 1);
    const pointBHalf1 = aesEncrypt(key, xorBytes(pointB.slice(1, 17), derivedHalf1));
    const pointBHalf2 = aesEncrypt(key, xorBytes(pointB.slice(17), derivedHalf2));
    const confirmationCode = checkEncode(concatBytes(
      integerToBytes(CONFIRMATION_CODE_PREFIX, 5), flag, addressHash, ownerEntropy, pointBPrefix, pointBHalf1, pointBHalf2
    ));

    return {
      encryptedWIF,
      confirmationCode,
      publicKey: bytesToString(publicKeyType === 'compressed' ? publicKey.getRawCompressed() : publicKey.getRawUncompressed()),
      seed: bytesToString(seed),
      publicKeyType,
      address
    };
  }

  // Confirm code

  /**
   * Checks a confirmation code against a passphrase, proving that an EC-multiplied key was made for it.
   *
   * @param passphrase - The passphrase.
   * @param confirmationCode - The confirmation code (`cfrm38...`).
   * @param options - Optional network, `detail: true` for the full result, and scrypt cost.
   * @returns The address, or the full result when `detail` is true.
   * @throws {PassphraseError} If the passphrase is wrong.
   */
  confirmCode(passphrase: string, confirmationCode: string, options: ConfirmCodeOptions & { detail: true }): Promise<ConfirmCodeResult>;
  confirmCode(passphrase: string, confirmationCode: string, options?: ConfirmCodeOptions): Promise<string>;
  confirmCode(passphrase: string, confirmationCode: string, options?: ConfirmCodeOptions): Promise<string | ConfirmCodeResult> {
    return runAsync(this.confirmCodeStep(passphrase, confirmationCode, options), options);
  }

  /** Blocking variant of {@link BIP38.confirmCode}. */
  confirmCodeSync(passphrase: string, confirmationCode: string, options: ConfirmCodeOptions & { detail: true }): ConfirmCodeResult;
  confirmCodeSync(passphrase: string, confirmationCode: string, options?: ConfirmCodeOptions): string;
  confirmCodeSync(passphrase: string, confirmationCode: string, options?: ConfirmCodeOptions): string | ConfirmCodeResult {
    return runSync(this.confirmCodeStep(passphrase, confirmationCode, options), options);
  }

  private confirmCodeStep(
    passphrase: string, confirmationCode: string, options?: ConfirmCodeOptions
  ): PassphraseStep<string | ConfirmCodeResult> {
    const network = this.checkNetwork(options?.network);
    let decoded: Uint8Array;
    try {
      decoded = checkDecode(confirmationCode);
    } catch {
      throw new BIP38Error('Invalid confirmation code');
    }
    if (decoded.length !== 51) {
      throw new BIP38Error('Invalid confirmation code length', { expected: 102, got: decoded.length });
    }
    const prefix = integerToBytes(CONFIRMATION_CODE_PREFIX, 5);
    if (!equalBytes(decoded.slice(0, 5), prefix)) {
      throw new BIP38Error('Invalid confirmation code prefix', { expected: bytesToString(prefix), got: bytesToString(decoded.slice(0, 5)) });
    }
    const flag = decoded[5];
    const addressHash = decoded.slice(6, 10);
    const ownerEntropy = decoded.slice(10, 18);
    const encryptedPointB = decoded.slice(18);
    const lotAndSequence = FLAGS.lotAndSequence.includes(flag) ? ownerEntropy.slice(4) : null;
    const ownerSalt = lotAndSequence ? ownerEntropy.slice(0, 4) : ownerEntropy;

    return {
      password: normalize(passphrase), salt: ownerSalt, length: 32,
      finish: (preFactor) => {
        const passFactor = lotAndSequence ? doubleSha256(concatBytes(preFactor, ownerEntropy)) : preFactor;
        if (!isValidScalar(passFactor)) {
          throw new BIP38Error('Invalid EC encrypted WIF (Wallet Import Format)');
        }
        const passPoint = SLIP10Secp256k1PrivateKey.fromBytes(passFactor).getPublicKey().getRawCompressed();
        const scryptHash = scrypt(passPoint, concatBytes(addressHash, ownerEntropy), 64, PASS_POINT_SCRYPT);
        const key = scryptHash.slice(32);
        const pointB = concatBytes(
          integerToBytes(encryptedPointB[0] ^ (scryptHash[63] & 1), 1),
          xorBytes(aesDecrypt(key, encryptedPointB.slice(1, 17)), scryptHash.slice(0, 16)),
          xorBytes(aesDecrypt(key, encryptedPointB.slice(17)), scryptHash.slice(16, 32))
        );

        let publicKey;
        try {
          publicKey = SLIP10Secp256k1PublicKey.fromPoint(
            SLIP10Secp256k1PublicKey.fromBytes(pointB).getPoint().multiply(bytesToInteger(passFactor))
          );
        } catch {
          // A wrong passphrase decrypts point B into bytes that are not a curve point
          throw new PassphraseError('Incorrect passphrase');
        }
        const publicKeyType: PublicKeyType = FLAGS.compression.includes(flag) ? 'compressed' : 'uncompressed';
        const address = this.address(publicKey, publicKeyType, network);
        if (!equalBytes(getChecksum(new TextEncoder().encode(address)), addressHash)) {
          throw new PassphraseError('Incorrect passphrase');
        }
        if (!options?.detail) return address;
        return {
          publicKey: bytesToString(publicKeyType === 'compressed' ? publicKey.getRawCompressed() : publicKey.getRawUncompressed()),
          publicKeyType,
          address,
          ...lotAndSequenceOf(lotAndSequence)
        };
      }
    };
  }

  // Decrypt

  /**
   * Decrypts an encrypted WIF (`6P...`), made with or without EC multiply.
   *
   * @param encryptedWIF - The encrypted WIF.
   * @param passphrase - The passphrase.
   * @param options - Optional network, `detail: true` for the full result, and scrypt cost.
   * @returns The WIF, or the full result when `detail` is true.
   * @throws {PassphraseError} If the passphrase is wrong.
   * @throws {WIFError} If the encrypted WIF has the wrong length.
   *
   * @example
   * await new BIP38(Bitcoin).decrypt('6PRVWUbkzzsbcVac2qwfssoUJAN1Xhrg6bNk8J7Nzm5H7kxEbn2Nh2ZoGg', 'TestingOneTwoThree');
   * // '5KN7MzqK5wt2TP1fQCYyHBtDrXdJuXbUzm4A9rKAteGu3Qi5CVR'
   */
  decrypt(encryptedWIF: string, passphrase: string, options: DecryptOptions & { detail: true }): Promise<DecryptResult>;
  decrypt(encryptedWIF: string, passphrase: string, options?: DecryptOptions): Promise<string>;
  decrypt(encryptedWIF: string, passphrase: string, options?: DecryptOptions): Promise<string | DecryptResult> {
    return runAsync(this.decryptStep(encryptedWIF, passphrase, options), options);
  }

  /** Blocking variant of {@link BIP38.decrypt}. */
  decryptSync(encryptedWIF: string, passphrase: string, options: DecryptOptions & { detail: true }): DecryptResult;
  decryptSync(encryptedWIF: string, passphrase: string, options?: DecryptOptions): string;
  decryptSync(encryptedWIF: string, passphrase: string, options?: DecryptOptions): string | DecryptResult {
    return runSync(this.decryptStep(encryptedWIF, passphrase, options), options);
  }

  private decryptStep(
    encryptedWIF: string, passphrase: string, options?: DecryptOptions
  ): PassphraseStep<string | DecryptResult> {
    const network = this.checkNetwork(options?.network);
    const decoded = decode(encryptedWIF);
    if (decoded.length !== 43) {
      throw new WIFError('Invalid encrypted WIF length', { expected: 43, got: decoded.length });
    }
    const prefix = decoded.slice(0, 2);
    const flag = decoded[2];
    const addressHash = decoded.slice(3, 7);

    if (equalBytes(prefix, integerToBytes(NO_EC_MULTIPLIED_PRIVATE_KEY_PREFIX, 2))) {
      let wifType: WIFType;
      if (flag === NO_EC_MULTIPLIED_WIF_FLAG) {
        wifType = 'wif';
      } else if (flag === NO_EC_MULTIPLIED_WIF_COMPRESSED_FLAG) {
        wifType = 'wif-compressed';
      } else {
        throw new BIP38Error('Invalid flag', {
          expected: [
            bytesToString(integerToBytes(NO_EC_MULTIPLIED_WIF_FLAG, 1)),
            bytesToString(integerToBytes(NO_EC_MULTIPLIED_WIF_COMPRESSED_FLAG, 1))
          ],
          got: bytesToString(integerToBytes(flag, 1))
        });
      }
      const publicKeyType: PublicKeyType = wifType === 'wif' ? 'uncompressed' : 'compressed';

      return {
        password: normalize(passphrase), salt: addressHash, length: 64,
        finish: (key) => {
          const derivedHalf1 = key.slice(0, 32);
          const derivedHalf2 = key.slice(32, 64);
          const privateKey = xorBytes(aesDecrypt(derivedHalf2, decoded.slice(7, 39)), derivedHalf1);
          if (!isValidScalar(privateKey)) {
            throw new BIP38Error('Invalid Non-EC encrypted WIF (Wallet Import Format)');
          }
          const publicKey = SLIP10Secp256k1PrivateKey.fromBytes(privateKey).getPublicKey();
          const address = this.address(publicKey, publicKeyType, network);
          if (!equalBytes(getChecksum(new TextEncoder().encode(address)), addressHash)) {
            throw new PassphraseError('Incorrect passphrase');
          }
          return this.decrypted(privateKey, wifType, publicKey, publicKeyType, address, null, null, network, options);
        }
      };
    }

    if (equalBytes(prefix, integerToBytes(EC_MULTIPLIED_PRIVATE_KEY_PREFIX, 2))) {
      const ownerEntropy = decoded.slice(7, 15);
      const encryptedHalf1Half1 = decoded.slice(15, 23);
      const encryptedHalf2 = decoded.slice(23, -4);
      const lotAndSequence = FLAGS.lotAndSequence.includes(flag) ? ownerEntropy.slice(4) : null;
      const ownerSalt = lotAndSequence ? ownerEntropy.slice(0, 4) : ownerEntropy;

      return {
        password: normalize(passphrase), salt: ownerSalt, length: 32,
        finish: (preFactor) => {
          const passFactor = lotAndSequence ? doubleSha256(concatBytes(preFactor, ownerEntropy)) : preFactor;
          if (!isValidScalar(passFactor)) {
            throw new BIP38Error('Invalid EC encrypted WIF (Wallet Import Format)');
          }
          const passPoint = SLIP10Secp256k1PrivateKey.fromBytes(passFactor).getPublicKey().getRawCompressed();
          const encryptedSeedB = scrypt(passPoint, concatBytes(addressHash, ownerEntropy), 64, PASS_POINT_SCRYPT);
          const key = encryptedSeedB.slice(32);

          const half2AndSeedBLast8 = xorBytes(aesDecrypt(key, encryptedHalf2), encryptedSeedB.slice(16, 32));
          const encryptedHalf1 = concatBytes(encryptedHalf1Half1, half2AndSeedBLast8.slice(0, 8));
          const seedB = concatBytes(
            xorBytes(aesDecrypt(key, encryptedHalf1), encryptedSeedB.slice(0, 16)), half2AndSeedBLast8.slice(8)
          );
          const factorB = doubleSha256(seedB);
          if (!isValidScalar(factorB)) {
            throw new BIP38Error('Invalid EC encrypted WIF (Wallet Import Format)');
          }

          const privateKey = integerToBytes((bytesToInteger(passFactor) * bytesToInteger(factorB)) % NP, 32);
          const publicKey = SLIP10Secp256k1PrivateKey.fromBytes(privateKey).getPublicKey();
          const compressed = FLAGS.compression.includes(flag);
          const publicKeyType: PublicKeyType = compressed ? 'compressed' : 'uncompressed';
          const address = this.address(publicKey, publicKeyType, network);
          if (!equalBytes(getChecksum(new TextEncoder().encode(address)), addressHash)) {
            throw new PassphraseError('Incorrect passphrase');
          }
          return this.decrypted(
            privateKey, compressed ? 'wif-compressed' : 'wif', publicKey, publicKeyType, address, seedB, lotAndSequence, network, options
          );
        }
      };
    }

    throw new BIP38Error('Invalid prefix', {
      expected: [
        bytesToString(integerToBytes(NO_EC_MULTIPLIED_PRIVATE_KEY_PREFIX, 2)),
        bytesToString(integerToBytes(EC_MULTIPLIED_PRIVATE_KEY_PREFIX, 2))
      ],
      got: bytesToString(prefix)
    });
  }

  // Helpers

  private decrypted(
    privateKey: Uint8Array, wifType: WIFType, publicKey: any, publicKeyType: PublicKeyType, address: string,
    seed: Uint8Array | null, lotAndSequence: Uint8Array | null, network: string, options?: DecryptOptions
  ): string | DecryptResult {
    const wif = this.encodeWIF(privateKey, wifType, network);
    if (!options?.detail) return wif;
    return {
      wif,
      privateKey: bytesToString(privateKey),
      wifType,
      publicKey: bytesToString(publicKeyType === 'compressed' ? publicKey.getRawCompressed() : publicKey.getRawUncompressed()),
      publicKeyType,
      seed: seed ? bytesToString(seed) : null,
      address,
      ...lotAndSequenceOf(lotAndSequence)
    };
  }

  private checkNetwork(network?: string): string {
    const name = network ?? this.network;
    if (typeof name !== 'string' || !this.networks.includes(name.toLowerCase())) {
      throw new NetworkError('Wrong network type', { expected: this.networks, got: name });
    }
    return name.toLowerCase();
  }

  private networkOf(network: string): any {
    return this.cryptocurrency.NETWORKS.getNetwork(network);
  }

  private address(publicKey: any, publicKeyType: PublicKeyType, network: string): string {
    // Always the Bitcoin alphabet, as python-bip38 does, so keys made by either library decrypt in the other
    return P2PKHAddress.encode(publicKey, {
      publicKeyAddressPrefix: this.networkOf(network).PUBLIC_KEY_ADDRESS_PREFIX,
      publicKeyType,
      alphabet: BITCOIN_ALPHABET
    });
  }

  /** Decodes a WIF of this cryptocurrency and network, checking its checksum and prefix. */
  private decodeWIF(wif: string, network: string): [Uint8Array, WIFType] {
    let raw: Uint8Array;
    try {
      raw = checkDecode(wif);
    } catch {
      throw new WIFError('Invalid Wallet Import Format (WIF)');
    }
    const prefix = integerToBytes(this.networkOf(network).WIF_PREFIX, 1);
    if (!equalBytes(raw.slice(0, 1), prefix)) {
      throw new WIFError('Invalid Wallet Import Format (WIF) prefix', {
        expected: bytesToString(prefix), got: bytesToString(raw.slice(0, 1))
      });
    }
    const body = raw.slice(1);
    if (body.length === 32) return [body, 'wif'];
    if (body.length === 33 && body[32] === 0x01) return [body.slice(0, 32), 'wif-compressed'];
    throw new WIFError('Invalid Wallet Import Format (WIF) length', { expected: [32, 33], got: body.length });
  }

  private encodeWIF(privateKey: Uint8Array, wifType: WIFType, network: string): string {
    const payload = concatBytes(
      integerToBytes(this.networkOf(network).WIF_PREFIX, 1),
      privateKey,
      wifType === 'wif-compressed' ? new Uint8Array([0x01]) : new Uint8Array()
    );
    return checkEncode(payload);
  }
}
