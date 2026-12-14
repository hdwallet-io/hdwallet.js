"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.BIP38 = void 0;
const utils_1 = require("@noble/hashes/utils");
const p2pkh_address_js_1 = require("./p2pkh-address.js");
const index_js_1 = require("./secp256k1/index.js");
const base58_js_1 = require("./libs/base58.js");
const crypto_js_1 = require("./crypto.js");
const utils_js_1 = require("./utils.js");
const consts_js_1 = require("./consts.js");
const exceptions_js_1 = require("./exceptions.js");
/** The light scrypt cost BIP38 uses on the pass point. */
const PASS_POINT_SCRYPT = { N: 1024, r: 1, p: 1 };
function normalize(passphrase) {
    return new TextEncoder().encode(passphrase.normalize('NFC'));
}
function cost(options) {
    return {
        N: options?.N ?? consts_js_1.SCRYPT_N, r: options?.r ?? consts_js_1.SCRYPT_R, p: options?.p ?? consts_js_1.SCRYPT_P, onProgress: options?.onProgress
    };
}
function runSync(step, options) {
    return step.finish((0, crypto_js_1.scrypt)(step.password, step.salt, step.length, cost(options)));
}
async function runAsync(step, options) {
    return step.finish(await (0, crypto_js_1.scryptAsync)(step.password, step.salt, step.length, cost(options)));
}
function lotAndSequenceOf(lotAndSequence) {
    if (!lotAndSequence)
        return { lot: null, sequence: null };
    const value = Number((0, utils_js_1.bytesToInteger)(lotAndSequence));
    const sequence = value % 4096;
    return { lot: (value - sequence) / 4096, sequence };
}
function isValidScalar(value) {
    const integer = (0, utils_js_1.bytesToInteger)(value);
    return integer > 0n && integer < consts_js_1.NP;
}
function isHDWalletCryptocurrency(cryptocurrency) {
    return typeof cryptocurrency.NETWORKS?.getNetworks === 'function';
}
/**
 * BIP38: passphrase-protected private keys.
 *
 * Encrypts and decrypts Wallet Import Format (WIF) keys with a passphrase, and creates
 * EC-multiplied keys from an intermediate code, for any of the 150+ cryptocurrencies of
 * `@hdwallet/bip38/cryptocurrencies` (Bitcoin, Litecoin, Dogecoin, Bismuth, ...). The
 * cryptocurrency classes of `@hdwallet/core` that support BIP38 are accepted too.
 *
 * The passphrase step runs scrypt with N=16384, r=8, p=8 and takes about a second. The
 * methods that use it return a Promise and report progress; scrypt still runs on the
 * calling thread, so in a browser run them in a Web Worker to keep the page responsive.
 * The `*Sync` variants block until done.
 *
 * @example
 * const bip38 = new BIP38(Bitcoin, 'mainnet');
 * await bip38.encrypt('5KN7MzqK5wt2TP1fQCYyHBtDrXdJuXbUzm4A9rKAteGu3Qi5CVR', 'TestingOneTwoThree');
 * // '6PRVWUbkzzsbcVac2qwfssoUJAN1Xhrg6bNk8J7Nzm5H7kxEbn2Nh2ZoGg'
 */
class BIP38 {
    cryptocurrency;
    networks;
    network;
    alphabet;
    prefixes;
    /**
     * @param cryptocurrency - A cryptocurrency class of `@hdwallet/bip38/cryptocurrencies`, e.g. `Bitcoin`,
     *   or of `@hdwallet/core/cryptocurrencies` that supports BIP38.
     * @param network - The network name. (default: `'mainnet'`)
     * @throws {CryptocurrencyError} If it is not a cryptocurrency class with networks, or does not support BIP38.
     * @throws {NetworkError} If the network is not one of the cryptocurrency's networks.
     */
    constructor(cryptocurrency, network = 'mainnet') {
        if (typeof cryptocurrency !== 'function' || typeof cryptocurrency.NETWORKS !== 'object' || cryptocurrency.NETWORKS === null) {
            throw new exceptions_js_1.CryptocurrencyError('Invalid cryptocurrency sub-class', {
                expected: 'a cryptocurrency class of @hdwallet/bip38 or @hdwallet/core, e.g. Bitcoin', got: typeof cryptocurrency
            });
        }
        this.cryptocurrency = cryptocurrency;
        if (isHDWalletCryptocurrency(cryptocurrency)) {
            if (!cryptocurrency.SUPPORT_BIP38) {
                throw new exceptions_js_1.CryptocurrencyError(`${cryptocurrency.NAME} does not support BIP38`, {
                    detail: 'BIP38 needs a secp256k1 cryptocurrency with a Wallet Import Format (WIF)'
                });
            }
            this.prefixes = {};
            for (const name of cryptocurrency.NETWORKS.getNetworks()) {
                const { WIF_PREFIX, PUBLIC_KEY_ADDRESS_PREFIX } = cryptocurrency.NETWORKS.getNetwork(name);
                if (WIF_PREFIX === undefined || PUBLIC_KEY_ADDRESS_PREFIX === undefined)
                    continue;
                this.prefixes[name] = { wifPrefix: WIF_PREFIX, addressPrefix: PUBLIC_KEY_ADDRESS_PREFIX };
            }
            this.alphabet = cryptocurrency.PARAMS?.ALPHABET ?? base58_js_1.BITCOIN_ALPHABET;
        }
        else {
            this.prefixes = cryptocurrency.NETWORKS;
            this.alphabet = cryptocurrency.ALPHABET ?? base58_js_1.BITCOIN_ALPHABET;
        }
        this.networks = Object.keys(this.prefixes);
        this.network = this.checkNetwork(network);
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
    static intermediateCode(passphrase, options) {
        return runAsync(BIP38.intermediateCodeStep(passphrase, options), options);
    }
    /** Blocking variant of `BIP38.intermediateCode`. */
    static intermediateCodeSync(passphrase, options) {
        return runSync(BIP38.intermediateCodeStep(passphrase, options), options);
    }
    static intermediateCodeStep(passphrase, options) {
        const ownerSalt = options?.ownerSalt ? (0, utils_js_1.getBytes)(options.ownerSalt) : (0, utils_1.randomBytes)(8);
        const lot = options?.lot ?? null;
        const sequence = options?.sequence ?? null;
        if (![4, 8].includes(ownerSalt.length)) {
            throw new exceptions_js_1.BIP38Error('Invalid owner salt length', { expected: [8, 16], got: (0, utils_js_1.bytesToString)(ownerSalt).length });
        }
        if (ownerSalt.length === 4 && (lot === null || sequence === null)) {
            throw new exceptions_js_1.BIP38Error('Invalid owner salt length for non lot/sequence', { expected: 16, got: (0, utils_js_1.bytesToString)(ownerSalt).length });
        }
        if ((lot !== null) !== (sequence !== null)) {
            throw new exceptions_js_1.BIP38Error('Both lot & sequence are required', { detail: `got: (lot ${lot}) & (sequence ${sequence})` });
        }
        let salt;
        let ownerEntropy;
        let magic;
        let toPassFactor;
        if (lot !== null && sequence !== null) {
            if (!Number.isInteger(lot) || lot < 100000 || lot > 999999) {
                throw new exceptions_js_1.BIP38Error('Invalid lot', { expected: '100000 <= lot <= 999999', got: lot });
            }
            if (!Number.isInteger(sequence) || sequence < 0 || sequence > 4095) {
                throw new exceptions_js_1.BIP38Error('Invalid sequence', { expected: '0 <= sequence <= 4095', got: sequence });
            }
            salt = ownerSalt.slice(0, 4);
            ownerEntropy = (0, utils_js_1.concatBytes)(salt, (0, utils_js_1.integerToBytes)(lot * 4096 + sequence, 4));
            magic = (0, utils_js_1.integerToBytes)(consts_js_1.MAGIC_LOT_AND_SEQUENCE, 8);
            toPassFactor = (preFactor) => (0, crypto_js_1.doubleSha256)((0, utils_js_1.concatBytes)(preFactor, ownerEntropy));
        }
        else {
            salt = ownerSalt;
            ownerEntropy = ownerSalt;
            magic = (0, utils_js_1.integerToBytes)(consts_js_1.MAGIC_NO_LOT_AND_SEQUENCE, 8);
            toPassFactor = (preFactor) => preFactor;
        }
        return {
            password: normalize(passphrase), salt, length: 32,
            finish: (key) => {
                const passPoint = index_js_1.PrivateKey.fromBytes(toPassFactor(key)).publicKey().rawCompressed();
                return (0, base58_js_1.checkEncode)((0, utils_js_1.concatBytes)(magic, ownerEntropy, passPoint));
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
    encrypt(wif, passphrase, options) {
        return runAsync(this.encryptStep(wif, passphrase, options), options);
    }
    /** Blocking variant of `BIP38.encrypt`. */
    encryptSync(wif, passphrase, options) {
        return runSync(this.encryptStep(wif, passphrase, options), options);
    }
    encryptStep(wif, passphrase, options) {
        const network = this.checkNetwork(options?.network);
        const [privateKey, wifType] = this.decodeWIF(wif, network);
        const compressed = wifType === 'wif-compressed';
        const flag = (0, utils_js_1.integerToBytes)(compressed ? consts_js_1.NO_EC_MULTIPLIED_WIF_COMPRESSED_FLAG : consts_js_1.NO_EC_MULTIPLIED_WIF_FLAG, 1);
        const publicKey = index_js_1.PrivateKey.fromBytes(privateKey).publicKey();
        const address = this.address(publicKey, compressed ? 'compressed' : 'uncompressed', network);
        const addressHash = (0, crypto_js_1.getChecksum)(new TextEncoder().encode(address));
        return {
            password: normalize(passphrase), salt: addressHash, length: 64,
            finish: (key) => {
                const derivedHalf1 = key.slice(0, 32);
                const derivedHalf2 = key.slice(32, 64);
                const encryptedHalf1 = (0, crypto_js_1.aesEncrypt)(derivedHalf2, (0, crypto_js_1.xorBytes)(privateKey.slice(0, 16), derivedHalf1.slice(0, 16)));
                const encryptedHalf2 = (0, crypto_js_1.aesEncrypt)(derivedHalf2, (0, crypto_js_1.xorBytes)(privateKey.slice(16, 32), derivedHalf1.slice(16, 32)));
                const encryptedPrivateKey = (0, utils_js_1.concatBytes)((0, utils_js_1.integerToBytes)(consts_js_1.NO_EC_MULTIPLIED_PRIVATE_KEY_PREFIX, 2), flag, addressHash, encryptedHalf1, encryptedHalf2);
                return (0, base58_js_1.encode)((0, utils_js_1.concatBytes)(encryptedPrivateKey, (0, crypto_js_1.getChecksum)(encryptedPrivateKey)));
            }
        };
    }
    // Create new encrypted WIF (EC multiply)
    /**
     * Creates a new EC-multiplied encrypted WIF from an intermediate code, with its confirmation code.
     * Needs no passphrase, so it is fast and synchronous.
     *
     * @param intermediatePassphrase - The intermediate code (`passphrase...`) from `BIP38.intermediateCode`.
     * @param wifType - `'wif'` (uncompressed) or `'wif-compressed'`. (default: `'wif'`)
     * @param options - Optional 24-byte seed (random by default) and network.
     * @returns The encrypted WIF, confirmation code, public key, seed, public key type and address.
     * @throws {PassphraseError} If the intermediate code is invalid.
     * @throws {WIFError} If the WIF type is unknown.
     */
    createNewEncryptedWIF(intermediatePassphrase, wifType = 'wif', options) {
        const network = this.checkNetwork(options?.network);
        const seed = options?.seed ? (0, utils_js_1.getBytes)(options.seed) : (0, utils_1.randomBytes)(24);
        let decoded;
        try {
            decoded = (0, base58_js_1.checkDecode)(intermediatePassphrase);
        }
        catch {
            throw new exceptions_js_1.PassphraseError('Invalid intermediate passphrase');
        }
        if (decoded.length !== 49) {
            throw new exceptions_js_1.PassphraseError('Invalid intermediate passphrase length', { expected: 49, got: decoded.length });
        }
        const magic = decoded.slice(0, 8);
        const ownerEntropy = decoded.slice(8, 16);
        const passPoint = decoded.slice(16);
        if (!consts_js_1.WIF_TYPES.includes(wifType)) {
            throw new exceptions_js_1.WIFError('Invalid wif type', { expected: consts_js_1.WIF_TYPES, got: wifType });
        }
        const publicKeyType = wifType === 'wif' ? 'uncompressed' : 'compressed';
        let flag;
        if ((0, utils_js_1.equalBytes)(magic, (0, utils_js_1.integerToBytes)(consts_js_1.MAGIC_LOT_AND_SEQUENCE, 8))) {
            flag = (0, utils_js_1.integerToBytes)(publicKeyType === 'uncompressed'
                ? consts_js_1.MAGIC_LOT_AND_SEQUENCE_UNCOMPRESSED_FLAG : consts_js_1.MAGIC_LOT_AND_SEQUENCE_COMPRESSED_FLAG, 1);
        }
        else if ((0, utils_js_1.equalBytes)(magic, (0, utils_js_1.integerToBytes)(consts_js_1.MAGIC_NO_LOT_AND_SEQUENCE, 8))) {
            flag = (0, utils_js_1.integerToBytes)(publicKeyType === 'uncompressed'
                ? consts_js_1.MAGIC_NO_LOT_AND_SEQUENCE_UNCOMPRESSED_FLAG : consts_js_1.MAGIC_NO_LOT_AND_SEQUENCE_COMPRESSED_FLAG, 1);
        }
        else {
            throw new exceptions_js_1.BIP38Error('Invalid magic', {
                expected: [
                    (0, utils_js_1.bytesToString)((0, utils_js_1.integerToBytes)(consts_js_1.MAGIC_LOT_AND_SEQUENCE, 8)), (0, utils_js_1.bytesToString)((0, utils_js_1.integerToBytes)(consts_js_1.MAGIC_NO_LOT_AND_SEQUENCE, 8))
                ],
                got: (0, utils_js_1.bytesToString)(magic)
            });
        }
        const factorB = (0, crypto_js_1.doubleSha256)(seed);
        if (!isValidScalar(factorB)) {
            throw new exceptions_js_1.BIP38Error('Invalid EC encrypted WIF (Wallet Import Format)');
        }
        const publicKey = index_js_1.PublicKey.fromPoint(index_js_1.PublicKey.fromBytes(passPoint).point().multiply((0, utils_js_1.bytesToInteger)(factorB)));
        const address = this.address(publicKey, publicKeyType, network);
        const addressHash = (0, crypto_js_1.getChecksum)(new TextEncoder().encode(address));
        const scryptHash = (0, crypto_js_1.scrypt)(passPoint, (0, utils_js_1.concatBytes)(addressHash, ownerEntropy), 64, PASS_POINT_SCRYPT);
        const derivedHalf1 = scryptHash.slice(0, 16);
        const derivedHalf2 = scryptHash.slice(16, 32);
        const key = scryptHash.slice(32);
        const encryptedHalf1 = (0, crypto_js_1.aesEncrypt)(key, (0, crypto_js_1.xorBytes)(seed.slice(0, 16), derivedHalf1));
        const encryptedHalf2 = (0, crypto_js_1.aesEncrypt)(key, (0, crypto_js_1.xorBytes)((0, utils_js_1.concatBytes)(encryptedHalf1.slice(8), seed.slice(16)), derivedHalf2));
        const encryptedWIF = (0, base58_js_1.checkEncode)((0, utils_js_1.concatBytes)((0, utils_js_1.integerToBytes)(consts_js_1.EC_MULTIPLIED_PRIVATE_KEY_PREFIX, 2), flag, addressHash, ownerEntropy, encryptedHalf1.slice(0, 8), encryptedHalf2));
        const pointB = index_js_1.PrivateKey.fromBytes(factorB).publicKey().rawCompressed();
        const pointBPrefix = (0, utils_js_1.integerToBytes)((scryptHash[63] & 1) ^ pointB[0], 1);
        const pointBHalf1 = (0, crypto_js_1.aesEncrypt)(key, (0, crypto_js_1.xorBytes)(pointB.slice(1, 17), derivedHalf1));
        const pointBHalf2 = (0, crypto_js_1.aesEncrypt)(key, (0, crypto_js_1.xorBytes)(pointB.slice(17), derivedHalf2));
        const confirmationCode = (0, base58_js_1.checkEncode)((0, utils_js_1.concatBytes)((0, utils_js_1.integerToBytes)(consts_js_1.CONFIRMATION_CODE_PREFIX, 5), flag, addressHash, ownerEntropy, pointBPrefix, pointBHalf1, pointBHalf2));
        return {
            encryptedWIF,
            confirmationCode,
            publicKey: (0, utils_js_1.bytesToString)(publicKeyType === 'compressed' ? publicKey.rawCompressed() : publicKey.rawUncompressed()),
            seed: (0, utils_js_1.bytesToString)(seed),
            publicKeyType,
            address
        };
    }
    confirmCode(passphrase, confirmationCode, options) {
        return runAsync(this.confirmCodeStep(passphrase, confirmationCode, options), options);
    }
    confirmCodeSync(passphrase, confirmationCode, options) {
        return runSync(this.confirmCodeStep(passphrase, confirmationCode, options), options);
    }
    confirmCodeStep(passphrase, confirmationCode, options) {
        const network = this.checkNetwork(options?.network);
        let decoded;
        try {
            decoded = (0, base58_js_1.checkDecode)(confirmationCode);
        }
        catch {
            throw new exceptions_js_1.BIP38Error('Invalid confirmation code');
        }
        if (decoded.length !== 51) {
            throw new exceptions_js_1.BIP38Error('Invalid confirmation code length', { expected: 102, got: decoded.length });
        }
        const prefix = (0, utils_js_1.integerToBytes)(consts_js_1.CONFIRMATION_CODE_PREFIX, 5);
        if (!(0, utils_js_1.equalBytes)(decoded.slice(0, 5), prefix)) {
            throw new exceptions_js_1.BIP38Error('Invalid confirmation code prefix', { expected: (0, utils_js_1.bytesToString)(prefix), got: (0, utils_js_1.bytesToString)(decoded.slice(0, 5)) });
        }
        const flag = decoded[5];
        const addressHash = decoded.slice(6, 10);
        const ownerEntropy = decoded.slice(10, 18);
        const encryptedPointB = decoded.slice(18);
        const lotAndSequence = consts_js_1.FLAGS.lotAndSequence.includes(flag) ? ownerEntropy.slice(4) : null;
        const ownerSalt = lotAndSequence ? ownerEntropy.slice(0, 4) : ownerEntropy;
        return {
            password: normalize(passphrase), salt: ownerSalt, length: 32,
            finish: (preFactor) => {
                const passFactor = lotAndSequence ? (0, crypto_js_1.doubleSha256)((0, utils_js_1.concatBytes)(preFactor, ownerEntropy)) : preFactor;
                if (!isValidScalar(passFactor)) {
                    throw new exceptions_js_1.BIP38Error('Invalid EC encrypted WIF (Wallet Import Format)');
                }
                const passPoint = index_js_1.PrivateKey.fromBytes(passFactor).publicKey().rawCompressed();
                const scryptHash = (0, crypto_js_1.scrypt)(passPoint, (0, utils_js_1.concatBytes)(addressHash, ownerEntropy), 64, PASS_POINT_SCRYPT);
                const key = scryptHash.slice(32);
                const pointB = (0, utils_js_1.concatBytes)((0, utils_js_1.integerToBytes)(encryptedPointB[0] ^ (scryptHash[63] & 1), 1), (0, crypto_js_1.xorBytes)((0, crypto_js_1.aesDecrypt)(key, encryptedPointB.slice(1, 17)), scryptHash.slice(0, 16)), (0, crypto_js_1.xorBytes)((0, crypto_js_1.aesDecrypt)(key, encryptedPointB.slice(17)), scryptHash.slice(16, 32)));
                let publicKey;
                try {
                    publicKey = index_js_1.PublicKey.fromPoint(index_js_1.PublicKey.fromBytes(pointB).point().multiply((0, utils_js_1.bytesToInteger)(passFactor)));
                }
                catch {
                    // A wrong passphrase decrypts point B into bytes that are not a curve point
                    throw new exceptions_js_1.PassphraseError('Incorrect passphrase');
                }
                const publicKeyType = consts_js_1.FLAGS.compression.includes(flag) ? 'compressed' : 'uncompressed';
                const address = this.address(publicKey, publicKeyType, network);
                if (!(0, utils_js_1.equalBytes)((0, crypto_js_1.getChecksum)(new TextEncoder().encode(address)), addressHash)) {
                    throw new exceptions_js_1.PassphraseError('Incorrect passphrase');
                }
                if (!options?.detail)
                    return address;
                return {
                    publicKey: (0, utils_js_1.bytesToString)(publicKeyType === 'compressed' ? publicKey.rawCompressed() : publicKey.rawUncompressed()),
                    publicKeyType,
                    address,
                    ...lotAndSequenceOf(lotAndSequence)
                };
            }
        };
    }
    decrypt(encryptedWIF, passphrase, options) {
        return runAsync(this.decryptStep(encryptedWIF, passphrase, options), options);
    }
    decryptSync(encryptedWIF, passphrase, options) {
        return runSync(this.decryptStep(encryptedWIF, passphrase, options), options);
    }
    decryptStep(encryptedWIF, passphrase, options) {
        const network = this.checkNetwork(options?.network);
        const decoded = (0, base58_js_1.decode)(encryptedWIF);
        if (decoded.length !== 43) {
            throw new exceptions_js_1.WIFError('Invalid encrypted WIF length', { expected: 43, got: decoded.length });
        }
        const prefix = decoded.slice(0, 2);
        const flag = decoded[2];
        const addressHash = decoded.slice(3, 7);
        if ((0, utils_js_1.equalBytes)(prefix, (0, utils_js_1.integerToBytes)(consts_js_1.NO_EC_MULTIPLIED_PRIVATE_KEY_PREFIX, 2))) {
            let wifType;
            if (flag === consts_js_1.NO_EC_MULTIPLIED_WIF_FLAG) {
                wifType = 'wif';
            }
            else if (flag === consts_js_1.NO_EC_MULTIPLIED_WIF_COMPRESSED_FLAG) {
                wifType = 'wif-compressed';
            }
            else {
                throw new exceptions_js_1.BIP38Error('Invalid flag', {
                    expected: [
                        (0, utils_js_1.bytesToString)((0, utils_js_1.integerToBytes)(consts_js_1.NO_EC_MULTIPLIED_WIF_FLAG, 1)),
                        (0, utils_js_1.bytesToString)((0, utils_js_1.integerToBytes)(consts_js_1.NO_EC_MULTIPLIED_WIF_COMPRESSED_FLAG, 1))
                    ],
                    got: (0, utils_js_1.bytesToString)((0, utils_js_1.integerToBytes)(flag, 1))
                });
            }
            const publicKeyType = wifType === 'wif' ? 'uncompressed' : 'compressed';
            return {
                password: normalize(passphrase), salt: addressHash, length: 64,
                finish: (key) => {
                    const derivedHalf1 = key.slice(0, 32);
                    const derivedHalf2 = key.slice(32, 64);
                    const privateKey = (0, crypto_js_1.xorBytes)((0, crypto_js_1.aesDecrypt)(derivedHalf2, decoded.slice(7, 39)), derivedHalf1);
                    if (!isValidScalar(privateKey)) {
                        throw new exceptions_js_1.BIP38Error('Invalid Non-EC encrypted WIF (Wallet Import Format)');
                    }
                    const publicKey = index_js_1.PrivateKey.fromBytes(privateKey).publicKey();
                    const address = this.address(publicKey, publicKeyType, network);
                    if (!(0, utils_js_1.equalBytes)((0, crypto_js_1.getChecksum)(new TextEncoder().encode(address)), addressHash)) {
                        throw new exceptions_js_1.PassphraseError('Incorrect passphrase');
                    }
                    return this.decrypted(privateKey, wifType, publicKey, publicKeyType, address, null, null, network, options);
                }
            };
        }
        if ((0, utils_js_1.equalBytes)(prefix, (0, utils_js_1.integerToBytes)(consts_js_1.EC_MULTIPLIED_PRIVATE_KEY_PREFIX, 2))) {
            const ownerEntropy = decoded.slice(7, 15);
            const encryptedHalf1Half1 = decoded.slice(15, 23);
            const encryptedHalf2 = decoded.slice(23, -4);
            const lotAndSequence = consts_js_1.FLAGS.lotAndSequence.includes(flag) ? ownerEntropy.slice(4) : null;
            const ownerSalt = lotAndSequence ? ownerEntropy.slice(0, 4) : ownerEntropy;
            return {
                password: normalize(passphrase), salt: ownerSalt, length: 32,
                finish: (preFactor) => {
                    const passFactor = lotAndSequence ? (0, crypto_js_1.doubleSha256)((0, utils_js_1.concatBytes)(preFactor, ownerEntropy)) : preFactor;
                    if (!isValidScalar(passFactor)) {
                        throw new exceptions_js_1.BIP38Error('Invalid EC encrypted WIF (Wallet Import Format)');
                    }
                    const passPoint = index_js_1.PrivateKey.fromBytes(passFactor).publicKey().rawCompressed();
                    const encryptedSeedB = (0, crypto_js_1.scrypt)(passPoint, (0, utils_js_1.concatBytes)(addressHash, ownerEntropy), 64, PASS_POINT_SCRYPT);
                    const key = encryptedSeedB.slice(32);
                    const half2AndSeedBLast8 = (0, crypto_js_1.xorBytes)((0, crypto_js_1.aesDecrypt)(key, encryptedHalf2), encryptedSeedB.slice(16, 32));
                    const encryptedHalf1 = (0, utils_js_1.concatBytes)(encryptedHalf1Half1, half2AndSeedBLast8.slice(0, 8));
                    const seedB = (0, utils_js_1.concatBytes)((0, crypto_js_1.xorBytes)((0, crypto_js_1.aesDecrypt)(key, encryptedHalf1), encryptedSeedB.slice(0, 16)), half2AndSeedBLast8.slice(8));
                    const factorB = (0, crypto_js_1.doubleSha256)(seedB);
                    if (!isValidScalar(factorB)) {
                        throw new exceptions_js_1.BIP38Error('Invalid EC encrypted WIF (Wallet Import Format)');
                    }
                    const privateKey = (0, utils_js_1.integerToBytes)(((0, utils_js_1.bytesToInteger)(passFactor) * (0, utils_js_1.bytesToInteger)(factorB)) % consts_js_1.NP, 32);
                    const publicKey = index_js_1.PrivateKey.fromBytes(privateKey).publicKey();
                    const compressed = consts_js_1.FLAGS.compression.includes(flag);
                    const publicKeyType = compressed ? 'compressed' : 'uncompressed';
                    const address = this.address(publicKey, publicKeyType, network);
                    if (!(0, utils_js_1.equalBytes)((0, crypto_js_1.getChecksum)(new TextEncoder().encode(address)), addressHash)) {
                        throw new exceptions_js_1.PassphraseError('Incorrect passphrase');
                    }
                    return this.decrypted(privateKey, compressed ? 'wif-compressed' : 'wif', publicKey, publicKeyType, address, seedB, lotAndSequence, network, options);
                }
            };
        }
        throw new exceptions_js_1.BIP38Error('Invalid prefix', {
            expected: [
                (0, utils_js_1.bytesToString)((0, utils_js_1.integerToBytes)(consts_js_1.NO_EC_MULTIPLIED_PRIVATE_KEY_PREFIX, 2)),
                (0, utils_js_1.bytesToString)((0, utils_js_1.integerToBytes)(consts_js_1.EC_MULTIPLIED_PRIVATE_KEY_PREFIX, 2))
            ],
            got: (0, utils_js_1.bytesToString)(prefix)
        });
    }
    // Helpers
    decrypted(privateKey, wifType, publicKey, publicKeyType, address, seed, lotAndSequence, network, options) {
        const wif = this.encodeWIF(privateKey, wifType, network);
        if (!options?.detail)
            return wif;
        return {
            wif,
            privateKey: (0, utils_js_1.bytesToString)(privateKey),
            wifType,
            publicKey: (0, utils_js_1.bytesToString)(publicKeyType === 'compressed' ? publicKey.rawCompressed() : publicKey.rawUncompressed()),
            publicKeyType,
            seed: seed ? (0, utils_js_1.bytesToString)(seed) : null,
            address,
            ...lotAndSequenceOf(lotAndSequence)
        };
    }
    checkNetwork(network) {
        const name = network ?? this.network;
        if (typeof name !== 'string' || !this.networks.includes(name.toLowerCase())) {
            throw new exceptions_js_1.NetworkError('Wrong network type', { expected: this.networks, got: name });
        }
        return name.toLowerCase();
    }
    networkOf(network) {
        return this.prefixes[network];
    }
    address(publicKey, publicKeyType, network) {
        // Always the Bitcoin alphabet, as python-bip38 does, so keys made by either library decrypt in the other
        return p2pkh_address_js_1.P2PKHAddress.encode(publicKey, {
            addressPrefix: this.networkOf(network).addressPrefix,
            publicKeyType,
            alphabet: base58_js_1.BITCOIN_ALPHABET
        });
    }
    /** Decodes a WIF of this cryptocurrency and network, checking its checksum and prefix. */
    decodeWIF(wif, network) {
        let raw;
        try {
            raw = (0, base58_js_1.checkDecode)(wif);
        }
        catch {
            throw new exceptions_js_1.WIFError('Invalid Wallet Import Format (WIF)');
        }
        const prefix = (0, utils_js_1.integerToBytes)(this.networkOf(network).wifPrefix);
        if (!(0, utils_js_1.equalBytes)(raw.slice(0, prefix.length), prefix)) {
            throw new exceptions_js_1.WIFError('Invalid Wallet Import Format (WIF) prefix', {
                expected: (0, utils_js_1.bytesToString)(prefix), got: (0, utils_js_1.bytesToString)(raw.slice(0, prefix.length))
            });
        }
        const body = raw.slice(prefix.length);
        if (body.length === 32)
            return [body, 'wif'];
        if (body.length === 33 && body[32] === 0x01)
            return [body.slice(0, 32), 'wif-compressed'];
        throw new exceptions_js_1.WIFError('Invalid Wallet Import Format (WIF) length', { expected: [32, 33], got: body.length });
    }
    encodeWIF(privateKey, wifType, network) {
        const payload = (0, utils_js_1.concatBytes)((0, utils_js_1.integerToBytes)(this.networkOf(network).wifPrefix), privateKey, wifType === 'wif-compressed' ? new Uint8Array([0x01]) : new Uint8Array());
        return (0, base58_js_1.checkEncode)(payload);
    }
}
exports.BIP38 = BIP38;
//# sourceMappingURL=bip38.js.map