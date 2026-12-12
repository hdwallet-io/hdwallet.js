// SPDX-License-Identifier: MIT

import { checkDecode, checkEncode } from '../libs/base58.js';
import { PUBLIC_KEY_TYPES } from '../consts.js';
import { PublicKey, SLIP10Secp256k1PublicKey, validateAndGetPublicKey } from '../eccs/index.js';
import { Bitcoin } from '../cryptocurrencies/index.js';
import {
  bytesToString, concatBytes, integerToBytes, getBytes, ensureString, equalBytes, bytesToHex
} from '../utils.js';
import { hash160 } from '../crypto.js';
import { Address } from './address.js';
import { AddressOptionsInterface } from '../interfaces.js';
import { AddressError } from '../exceptions.js';

/**
 * Class representing a Bitcoin P2PKH (Pay-to-PubKey-Hash) address.
 * Provides methods for encoding public keys to P2PKH addresses and decoding P2PKH addresses back to the public key hash.
 */
export class P2PKHAddress extends Address {

  static publicKeyAddressPrefix: number = Bitcoin.NETWORKS.MAINNET.PUBLIC_KEY_ADDRESS_PREFIX;
  static alphabet: string = Bitcoin.PARAMS.ALPHABET;

  /**
   * Returns the display name of this address type.
   * @returns {string} Name of the address type ("P2PKH").
   */
  static getName(): string {
    return 'P2PKH';
  }

  /**
   * Encodes a public key into a Bitcoin P2PKH address.
   *
   * @param {Uint8Array | string | PublicKey} publicKey - The public key to encode.
   * @param {AddressOptionsInterface} options - Optional encoding options:
   *   - publicKeyAddressPrefix: prefix byte for the address
   *   - publicKeyType: whether to use compressed or uncompressed public key
   *   - alphabet: Base58 alphabet
   * @returns {string} Base58-encoded P2PKH address.
   */
  static encode(
    publicKey: Uint8Array | string | PublicKey, options: AddressOptionsInterface = {
      publicKeyAddressPrefix: this.publicKeyAddressPrefix,
      publicKeyType: PUBLIC_KEY_TYPES.COMPRESSED,
      alphabet: this.alphabet
    }
  ): string {

    const prefixValue = options.publicKeyAddressPrefix ?? this.publicKeyAddressPrefix;
    const prefixBytes = integerToBytes(prefixValue);

    const pk = validateAndGetPublicKey(publicKey, SLIP10Secp256k1PublicKey);

    const rawPubBytes =
      options.publicKeyType === PUBLIC_KEY_TYPES.UNCOMPRESSED
        ? pk.getRawUncompressed() : pk.getRawCompressed();

    const pubKeyHash = hash160(getBytes(rawPubBytes));
    const payload = concatBytes(prefixBytes, pubKeyHash);
    const alphabet = options.alphabet ?? this.alphabet;
    return ensureString(checkEncode(payload, alphabet));
  }

  /**
   * Decodes a Bitcoin P2PKH address into its public key hash.
   *
   * @param {string} address - The P2PKH address to decode.
   * @param {AddressOptionsInterface} options - Optional decoding options:
   *   - publicKeyAddressPrefix: expected prefix byte
   *   - alphabet: Base58 alphabet
   * @returns {string} The public key hash extracted from the address.
   * @throws {AddressError} If the address has invalid length or prefix.
   */
  static decode(
    address: string, options: AddressOptionsInterface = {
      publicKeyAddressPrefix: this.publicKeyAddressPrefix,
      alphabet: this.alphabet
    }
  ): string {

    const prefixValue = options.publicKeyAddressPrefix ?? this.publicKeyAddressPrefix;
    const prefixBytes = getBytes(integerToBytes(prefixValue));

    const alphabet = options.alphabet ?? this.alphabet;
    const decoded = checkDecode(address, alphabet);

    const expectedLen = prefixBytes.length + 20;
    if (decoded.length !== expectedLen) {
      throw new AddressError(
        'Invalid length', { expected: expectedLen, got: decoded.length }
      );
    }

    const gotPrefix = decoded.slice(0, prefixBytes.length);
    if (!equalBytes(prefixBytes, gotPrefix)) {
      throw new AddressError(
        'Invalid prefix', { expected: bytesToHex(prefixBytes), got: bytesToHex(gotPrefix) }
      );
    }

    const pubKeyHash = decoded.slice(prefixBytes.length);
    return bytesToString(pubKeyHash);
  }
}
