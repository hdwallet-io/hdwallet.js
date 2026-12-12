// SPDX-License-Identifier: MIT

import { cashaddrEncode, cashaddrDecode } from '../libs/cashaddr.js';
import { PUBLIC_KEY_TYPES } from '../consts.js';
import { PublicKey, SLIP10Secp256k1PublicKey, validateAndGetPublicKey } from '../eccs/index.js';
import { BitcoinCash } from '../cryptocurrencies/index.js';
import { bytesToString, getBytes } from '../utils.js';
import { hash160 } from '../crypto.js';
import { Address } from './address.js';
import { AddressOptionsInterface } from '../interfaces.js';
import { AddressError } from '../exceptions.js';

/**
 * Class representing a Bitcoin Cash CashAddr address.
 * Provides methods for encoding public keys to CashAddr addresses and decoding CashAddr addresses back to the public key hash.
 */
export class BitcoinCashAddress extends Address {

  static hrp: string = BitcoinCash.NETWORKS.MAINNET.HRP;
  static publicKeyAddressPrefix: number = BitcoinCash.NETWORKS.MAINNET.STD_PUBLIC_KEY_ADDRESS_PREFIX;
  static scriptAddressPrefix: number = BitcoinCash.NETWORKS.MAINNET.STD_SCRIPT_ADDRESS_PREFIX;

  /**
   * Returns the display name of this address type.
   * @returns {string} Name of the address type ("BitcoinCash").
   */
  static getName(): string {
    return 'BitcoinCash';
  }

  /**
   * Encodes a public key into a Bitcoin Cash CashAddr address.
   *
   * @param {Uint8Array | string | PublicKey} publicKey - The public key to encode.
   * @param {AddressOptionsInterface} options - Optional encoding options:
   *   - hrp: human-readable part (prefix) of the address
   *   - publicKeyAddressPrefix: CashAddr version byte, 0x00 for P2PKH and 0x10 for token-aware P2PKH
   *   - publicKeyType: whether to use compressed or uncompressed public key
   * @returns {string} The CashAddr address.
   */
  static encode(
    publicKey: Uint8Array | string | PublicKey, options: AddressOptionsInterface = {
      hrp: this.hrp,
      publicKeyAddressPrefix: this.publicKeyAddressPrefix,
      publicKeyType: PUBLIC_KEY_TYPES.COMPRESSED
    }
  ): string {

    const hrp = options.hrp ?? this.hrp;
    const publicKeyAddressPrefix = options.publicKeyAddressPrefix ?? this.publicKeyAddressPrefix;
    this.validatePublicKeyAddressPrefix(publicKeyAddressPrefix);

    const pk = validateAndGetPublicKey(publicKey, SLIP10Secp256k1PublicKey);
    const rawPubBytes =
      options.publicKeyType === PUBLIC_KEY_TYPES.UNCOMPRESSED
        ? pk.getRawUncompressed() : pk.getRawCompressed();

    return cashaddrEncode(hrp, publicKeyAddressPrefix, hash160(getBytes(rawPubBytes)));
  }

  /**
   * Decodes a Bitcoin Cash CashAddr address into its public key hash.
   *
   * @param {string} address - The CashAddr address to decode, with or without its prefix.
   * @param {AddressOptionsInterface} options - Optional decoding options:
   *   - hrp: expected human-readable part (prefix)
   *   - publicKeyAddressPrefix: expected CashAddr version byte, 0x00 for P2PKH and 0x10 for token-aware P2PKH
   * @returns {string} The public key hash extracted from the address.
   * @throws {AddressError} If the version byte doesn't match the expected one.
   */
  static decode(
    address: string, options: AddressOptionsInterface = {
      hrp: this.hrp,
      publicKeyAddressPrefix: this.publicKeyAddressPrefix
    }
  ): string {

    const hrp = options.hrp ?? this.hrp;
    const publicKeyAddressPrefix = options.publicKeyAddressPrefix ?? this.publicKeyAddressPrefix;
    this.validatePublicKeyAddressPrefix(publicKeyAddressPrefix);

    const [, version, addressHash] = cashaddrDecode(address, hrp);
    if (version !== publicKeyAddressPrefix) {
      throw new AddressError('Invalid CashAddr version byte', {
        expected: `0x${publicKeyAddressPrefix.toString(16).padStart(2, '0')}`,
        got: `0x${version.toString(16).padStart(2, '0')}`
      });
    }
    return bytesToString(addressHash);
  }

  /**
   * Checks that the prefix is a CashAddr P2PKH version byte for a 160-bit hash:
   * 0x00 for P2PKH, or 0x10 for token-aware P2PKH (CashTokens).
   *
   * @param {number} publicKeyAddressPrefix - The CashAddr version byte.
   * @throws {AddressError} If the version byte is not 0x00 or 0x10.
   */
  static validatePublicKeyAddressPrefix(publicKeyAddressPrefix: number): void {
    if (![0x00, 0x10].includes(publicKeyAddressPrefix)) {
      throw new AddressError('Invalid CashAddr P2PKH version byte', {
        expected: ['0x00', '0x10'], got: `0x${publicKeyAddressPrefix.toString(16).padStart(2, '0')}`
      });
    }
  }
}
