// SPDX-License-Identifier: MIT

import { Polkadot } from '../cryptocurrencies/index.js';
import { encode as base58Encode, decode as base58Decode } from '../libs/base58.js';
import { SLIP10Ed25519PublicKey, PublicKey, validateAndGetPublicKey } from '../eccs/index.js';
import { blake2b } from '../crypto.js';
import { bytesToString, concatBytes, equalBytes, toBuffer } from '../utils.js';
import { AddressOptionsInterface } from '../interfaces.js';
import { AddressError } from '../exceptions.js';
import { Address } from './address.js';

/**
 * SS58 address of an Ed25519 account (https://developers.polkadot.com/reference/parachains/accounts/).
 * The `publicKeyAddressPrefix` is the SS58 address format (network identifier), `0` for Polkadot,
 * `2` for Kusama and `42` for generic Substrate.
 */
export class PolkadotAddress extends Address {

  static publicKeyAddressPrefix: number = Polkadot.NETWORKS.MAINNET.PUBLIC_KEY_ADDRESS_PREFIX;
  static checksumPrefix: string = Polkadot.PARAMS.CHECKSUM_PREFIX;
  static checksumLength: number = Polkadot.PARAMS.CHECKSUM_LENGTH;

  static getName(): string {
    return 'Polkadot';
  }

  /**
   * Compute the SS58 checksum of the address format and public key bytes.
   *
   * @param data - The address format bytes followed by the public key.
   * @returns The checksum.
   */
  static computeChecksum(data: Uint8Array): Uint8Array {
    return blake2b(concatBytes(toBuffer(this.checksumPrefix, 'utf8'), data), 64).slice(0, this.checksumLength);
  }

  /**
   * Encode an SS58 address format, as one byte up to 63 and as two bytes from 64 to 16383.
   *
   * @param prefix - The SS58 address format.
   * @returns The encoded address format.
   */
  static encodePrefix(prefix: number): Uint8Array {
    if (!Number.isInteger(prefix) || prefix < 0 || prefix > 16383 || prefix === 46 || prefix === 47) {
      // 46 and 47 are reserved
      throw new AddressError(`Invalid SS58 address format (expected: 0-16383 except 46 and 47, got: ${prefix})`);
    }
    if (prefix < 64) {
      return new Uint8Array([ prefix ]);
    }
    return new Uint8Array([
      ((prefix & 0xfc) >> 2) | 0x40, (prefix >> 8) | ((prefix & 0x03) << 6)
    ]);
  }

  /**
   * Encode a public key into a Polkadot address.
   *
   * @param publicKey - The public key to encode.
   * @param options - `publicKeyAddressPrefix`: the SS58 address format (optional).
   * @returns The encoded Polkadot address.
   */
  static encode(
    publicKey: Uint8Array | string | PublicKey, options: AddressOptionsInterface = { }
  ): string {
    const pk = validateAndGetPublicKey(publicKey, SLIP10Ed25519PublicKey);
    const data = concatBytes(
      this.encodePrefix(options.publicKeyAddressPrefix ?? this.publicKeyAddressPrefix),
      pk.getRawCompressed().slice(1)
    );
    return base58Encode(concatBytes(data, this.computeChecksum(data)));
  }

  /**
   * Decode a Polkadot address back into its public key.
   *
   * @param address - The Polkadot address to decode.
   * @param options - `publicKeyAddressPrefix`: the expected SS58 address format (optional).
   * @returns The decoded public key.
   */
  static decode(
    address: string, options: AddressOptionsInterface = { }
  ): string {
    const prefix = this.encodePrefix(options.publicKeyAddressPrefix ?? this.publicKeyAddressPrefix);
    let addressDecode: Uint8Array;
    try {
      addressDecode = base58Decode(address);
    } catch {
      throw new AddressError('Invalid Base58 address');
    }

    const expectedLength = prefix.length + SLIP10Ed25519PublicKey.getCompressedLength() - 1 + this.checksumLength;
    if (addressDecode.length !== expectedLength) {
      throw new AddressError(`Invalid length (expected: ${expectedLength}, got: ${addressDecode.length})`);
    }

    const data = addressDecode.slice(0, -this.checksumLength);
    const checksum = addressDecode.slice(-this.checksumLength);
    const checksumGot = this.computeChecksum(data);
    if (!equalBytes(checksum, checksumGot)) {
      throw new AddressError(
        `Invalid checksum (expected: ${bytesToString(checksumGot)}, got: ${bytesToString(checksum)})`
      );
    }

    const prefixGot = data.slice(0, prefix.length);
    if (!equalBytes(prefix, prefixGot)) {
      throw new AddressError(`Invalid prefix (expected: ${bytesToString(prefix)}, got: ${bytesToString(prefixGot)})`);
    }

    const publicKey = data.slice(prefix.length);
    if (!SLIP10Ed25519PublicKey.isValidBytes(publicKey)) {
      throw new AddressError(`Invalid SLIP10-Ed25519 public key ${bytesToString(publicKey)}`);
    }
    return bytesToString(publicKey);
  }
}
