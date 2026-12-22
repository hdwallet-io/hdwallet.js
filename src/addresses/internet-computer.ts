// SPDX-License-Identifier: MIT

import { InternetComputer } from '../cryptocurrencies/index.js';
import { encodeNoPadding, decode as base32Decode } from '../libs/base32.js';
import { SLIP10Secp256k1PublicKey, PublicKey, validateAndGetPublicKey } from '../eccs/index.js';
import { sha224, crc32 } from '../crypto.js';
import { bytesToString, concatBytes, equalBytes, getBytes, toBuffer } from '../utils.js';
import { AddressOptionsInterface } from '../interfaces.js';
import { AddressError } from '../exceptions.js';
import { Address } from './address.js';

function groupsOfFive(text: string): string {
  return (text.match(/.{1,5}/g) ?? []).join('-');
}

/**
 * Internet Computer address of a secp256k1 public key (https://internetcomputer.org/docs/references/ledger),
 * as an account identifier (`account-id`, 64 hex characters, the default) or as a principal
 * (`principal`, dash-separated base32 text).
 */
export class InternetComputerAddress extends Address {

  static derPublicKeyPrefix: Uint8Array = getBytes(InternetComputer.PARAMS.DER_PUBLIC_KEY_PREFIX);
  static selfAuthenticatingTag: number = InternetComputer.PARAMS.SELF_AUTHENTICATING_TAG;
  static accountIdDomainSeparator: Uint8Array = toBuffer(InternetComputer.PARAMS.ACCOUNT_ID_DOMAIN_SEPARATOR, 'utf8');

  static getName(): string {
    return 'Internet-Computer';
  }

  /**
   * Get the address type from the options, `account-id` when none is given.
   *
   * @param options - Options with the optional `addressType`.
   * @returns The address type.
   */
  static getAddressType(options: AddressOptionsInterface = { }): string {
    const addressType = options.addressType ?? InternetComputer.DEFAULT_ADDRESS_TYPE;
    if (!InternetComputer.ADDRESS_TYPES.getAddressTypes().includes(addressType)) {
      throw new AddressError(`Invalid ${this.getName()} address type`, {
        expected: InternetComputer.ADDRESS_TYPES.getAddressTypes(), got: addressType
      });
    }
    return addressType;
  }

  /**
   * Get the self-authenticating principal of a public key: the SHA-224 hash of the DER-encoded
   * public key, followed by the tag `0x02`.
   *
   * @param publicKey - The public key.
   * @returns The 29-byte principal.
   */
  static getPrincipal(publicKey: Uint8Array | string | PublicKey): Uint8Array {
    const pk = validateAndGetPublicKey(publicKey, SLIP10Secp256k1PublicKey);
    return concatBytes(
      sha224(concatBytes(this.derPublicKeyPrefix, pk.getRawUncompressed())),
      new Uint8Array([ this.selfAuthenticatingTag ])
    );
  }

  /**
   * Get the account identifier of a principal and subaccount: the CRC-32 (big-endian) of the
   * SHA-224 hash, followed by the hash.
   *
   * @param principal - The principal.
   * @param subaccount - The 32-byte subaccount, zeros for the default account.
   * @returns The 32-byte account identifier.
   */
  static getAccountId(principal: Uint8Array, subaccount: Uint8Array = new Uint8Array(32)): Uint8Array {
    const hash = sha224(concatBytes(this.accountIdDomainSeparator, principal, subaccount));
    return concatBytes(crc32(hash), hash);
  }

  /**
   * Encode a public key into an Internet Computer address.
   *
   * @param publicKey - The public key to encode.
   * @param options - `addressType`: `account-id` (default) or `principal` (optional).
   * @returns The encoded Internet Computer address.
   */
  static encode(
    publicKey: Uint8Array | string | PublicKey, options: AddressOptionsInterface = { }
  ): string {
    const principal = this.getPrincipal(publicKey);
    if (this.getAddressType(options) === InternetComputer.ADDRESS_TYPES.ACCOUNT_ID) {
      return bytesToString(this.getAccountId(principal));
    }
    return groupsOfFive(encodeNoPadding(bytesToString(concatBytes(crc32(principal), principal))).toLowerCase());
  }

  /**
   * Decode and check an Internet Computer address. An account identifier decodes into its SHA-224
   * hash, and a principal into the SHA-224 hash of the DER-encoded public key; neither can be turned
   * back into the public key.
   *
   * @param address - The Internet Computer address to decode.
   * @param options - `addressType`: `account-id` (default) or `principal` (optional).
   * @returns The decoded hash.
   */
  static decode(
    address: string, options: AddressOptionsInterface = { }
  ): string {
    if (this.getAddressType(options) === InternetComputer.ADDRESS_TYPES.ACCOUNT_ID) {
      if (address.length !== 64) {
        throw new AddressError(`Invalid length (expected: 64, got: ${address.length})`);
      }
      if (!/^[0-9a-fA-F]+$/.test(address)) {
        throw new AddressError(`Invalid ${this.getName()} account identifier, not a hex string`);
      }
      const addressDecode = getBytes(address);
      const checksum = addressDecode.slice(0, 4);
      const checksumGot = crc32(addressDecode.slice(4));
      if (!equalBytes(checksum, checksumGot)) {
        throw new AddressError(
          `Invalid checksum (expected: ${bytesToString(checksumGot)}, got: ${bytesToString(checksum)})`
        );
      }
      return bytesToString(addressDecode.slice(4));
    }

    const text = address.replace(/-/g, '');
    if (address !== groupsOfFive(text) || !/^[a-z2-7]*$/.test(text)) {
      throw new AddressError(`Invalid ${this.getName()} principal, not lowercase groups of five characters`);
    }
    let addressDecode: Uint8Array;
    try {
      addressDecode = getBytes(base32Decode(text.toUpperCase()));
    } catch {
      throw new AddressError(`Invalid ${this.getName()} principal, not lowercase base32`);
    }
    if (addressDecode.length !== 33) {
      throw new AddressError(`Invalid length (expected: 33, got: ${addressDecode.length})`);
    }
    const checksum = addressDecode.slice(0, 4);
    const principal = addressDecode.slice(4);
    const checksumGot = crc32(principal);
    if (!equalBytes(checksum, checksumGot)) {
      throw new AddressError(
        `Invalid checksum (expected: ${bytesToString(checksumGot)}, got: ${bytesToString(checksum)})`
      );
    }
    if (principal[principal.length - 1] !== this.selfAuthenticatingTag) {
      throw new AddressError(
        `Invalid principal tag (expected: 0x0${this.selfAuthenticatingTag}, got: 0x${principal[principal.length - 1].toString(16).padStart(2, '0')})`
      );
    }
    return bytesToString(principal.slice(0, -1));
  }
}
