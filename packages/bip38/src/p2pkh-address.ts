// SPDX-License-Identifier: MIT

import { checkDecode, checkEncode, BITCOIN_ALPHABET } from './libs/base58.js';
import { hash160 } from './crypto.js';
import { Bitcoin } from './cryptocurrencies.js';
import { BIP38Error } from './exceptions.js';
import { PublicKeyType } from './interfaces.js';
import { PublicKey } from './secp256k1/index.js';
import { bytesToString, concatBytes, equalBytes, integerToBytes } from './utils.js';

export interface P2PKHAddressEncodeOptions {
  /** The address prefix. (default: Bitcoin mainnet's `0x00`) */
  addressPrefix?: number;
  /** `'compressed'` or `'uncompressed'`. (default: `'compressed'`) */
  publicKeyType?: PublicKeyType;
  /** The Base58 alphabet. (default: Bitcoin's) */
  alphabet?: string;
}

export interface P2PKHAddressDecodeOptions {
  /** The address prefix. (default: Bitcoin mainnet's `0x00`) */
  addressPrefix?: number;
  /** The Base58 alphabet. (default: Bitcoin's) */
  alphabet?: string;
}

/** Pay-to-PubKey-Hash (P2PKH) addresses: Base58Check of the address prefix and the Hash160 of a public key. */
export class P2PKHAddress {

  /**
   * Encodes a public key into a P2PKH address.
   *
   * @param publicKey - The public key, as bytes, a hex string or a `PublicKey`.
   * @param options - The address prefix, public key type and alphabet.
   * @returns The address.
   */
  static encode(publicKey: Uint8Array | string | PublicKey, options: P2PKHAddressEncodeOptions = {}): string {
    const key = publicKey instanceof PublicKey ? publicKey : PublicKey.fromBytes(publicKey);
    const addressPrefix = integerToBytes(options.addressPrefix ?? Bitcoin.NETWORKS.mainnet.addressPrefix);
    return checkEncode(
      concatBytes(addressPrefix, hash160(key.raw(options.publicKeyType ?? 'compressed'))),
      options.alphabet ?? BITCOIN_ALPHABET
    );
  }

  /**
   * Decodes a P2PKH address into the Hash160 of its public key.
   *
   * @param address - The address.
   * @param options - The address prefix and alphabet.
   * @returns The public key hash, as a hex string.
   * @throws {BIP38Error} If the checksum, prefix or length is wrong.
   */
  static decode(address: string, options: P2PKHAddressDecodeOptions = {}): string {
    const addressPrefix = integerToBytes(options.addressPrefix ?? Bitcoin.NETWORKS.mainnet.addressPrefix);
    let decoded: Uint8Array;
    try {
      decoded = checkDecode(address, options.alphabet ?? BITCOIN_ALPHABET);
    } catch {
      throw new BIP38Error('Invalid P2PKH address checksum');
    }
    const prefix = decoded.slice(0, addressPrefix.length);
    if (!equalBytes(prefix, addressPrefix)) {
      throw new BIP38Error('Invalid P2PKH address prefix', { expected: bytesToString(addressPrefix), got: bytesToString(prefix) });
    }
    const publicKeyHash = decoded.slice(addressPrefix.length);
    if (publicKeyHash.length !== 20) {
      throw new BIP38Error('Invalid P2PKH address length', { expected: 20, got: publicKeyHash.length });
    }
    return bytesToString(publicKeyHash);
  }
}
