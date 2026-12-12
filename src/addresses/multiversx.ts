// SPDX-License-Identifier: MIT

import { MultiversX } from '../cryptocurrencies/index.js';
import { bech32Encode, bech32Decode } from '../libs/bech32.js';
import { SLIP10Ed25519PublicKey, PublicKey, validateAndGetPublicKey } from '../eccs/index.js';
import { bytesToString, getBytes } from '../utils.js';
import { AddressOptionsInterface } from '../interfaces.js';
import { AddressError } from '../exceptions.js';
import { Address } from './address.js';

/**
 * Class representing a MultiversX (formerly Elrond) blockchain address.
 * Supports Bech32 encoding with configurable human-readable part (HRP) for different networks.
 */
export class MultiversXAddress extends Address {

  static hrp: string = MultiversX.NETWORKS.MAINNET.HRP;

  /**
   * Returns the display name of this address type.
   * @returns {string} Name of the address type.
   */
  static getName(): string {
    return 'MultiversX';
  }

  /**
   * Encodes a public key into a MultiversX address.
   * Uses Bech32 encoding, omitting the first byte of the compressed public key.
   *
   * @param {Uint8Array | string | PublicKey} publicKey - The public key to encode.
   * @param {AddressOptionsInterface} [options] - Optional parameters.
   * @param {string} [options.hrp=this.hrp] - Human-readable part for Bech32 encoding.
   * @returns {string} The encoded MultiversX address.
   * @throws {AddressError} If the public key is invalid.
   */
  static encode(
    publicKey: Uint8Array | string | PublicKey, options: AddressOptionsInterface = {
      hrp: this.hrp
    }
  ): string {
    const pk = validateAndGetPublicKey(publicKey, SLIP10Ed25519PublicKey);
    const raw = pk.getRawCompressed().subarray(1);
    return bech32Encode(options.hrp ?? this.hrp, getBytes(raw));
  }

  /**
   * Decodes a MultiversX address back into the public key bytes.
   * Verifies Bech32 decoding with the specified HRP.
   *
   * @param {string} address - The MultiversX address to decode.
   * @param {AddressOptionsInterface} [options] - Optional parameters.
   * @param {string} [options.hrp=this.hrp] - Expected human-readable part.
   * @returns {string} The public key bytes as a string.
   * @throws {AddressError} If the address is invalid or Bech32 decoding fails.
   */
  static decode(
    address: string, options: AddressOptionsInterface = {
      hrp: this.hrp
    }
  ): string {
    const [hrpGot, data] = bech32Decode(options.hrp ?? this.hrp, address);
    if (!data) {
      throw new AddressError('Invalid Bech32 decoding result');
    }
    return bytesToString(data);
  }
}
