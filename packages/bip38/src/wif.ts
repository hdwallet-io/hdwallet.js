// SPDX-License-Identifier: MIT

import { checkDecode, checkEncode } from './libs/base58.js';
import { getChecksum } from './crypto.js';
import { Bitcoin, ICryptocurrency } from './cryptocurrencies.js';
import { WIF_TYPES } from './consts.js';
import { NetworkError, Secp256k1Error, WIFError } from './exceptions.js';
import { WIFType } from './interfaces.js';
import { bytesToString, concatBytes, equalBytes, getBytes, integerToBytes } from './utils.js';

/** The byte after the private key of a compressed WIF. */
const COMPRESSED_PRIVATE_KEY_PREFIX: number = 0x01;

/** The WIF prefix of a cryptocurrency's network. */
function wifPrefixOf(cryptocurrency: typeof ICryptocurrency, network: string): number {
  const prefixes = cryptocurrency.NETWORKS?.[network];
  if (!prefixes) {
    throw new NetworkError('Wrong network type', { expected: Object.keys(cryptocurrency.NETWORKS ?? {}), got: network });
  }
  return prefixes.wifPrefix;
}

/**
 * Encodes a private key into its uncompressed and compressed Wallet Import Formats (WIF).
 *
 * @param privateKey - The 32-byte private key, or its hex string.
 * @param wifPrefix - The WIF prefix. (default: Bitcoin mainnet's `0x80`)
 * @returns The WIF and the compressed WIF.
 * @throws {Secp256k1Error} If the private key is not 32 bytes.
 */
export function encodeWIF(
  privateKey: Uint8Array | string, wifPrefix: number = Bitcoin.NETWORKS.mainnet.wifPrefix
): [string, string] {
  const key = getBytes(privateKey);
  if (key.length !== 32) {
    throw new Secp256k1Error('Invalid private key length', { expected: 32, got: key.length });
  }
  const prefix = integerToBytes(wifPrefix);
  return [
    checkEncode(concatBytes(prefix, key)),
    checkEncode(concatBytes(prefix, key, integerToBytes(COMPRESSED_PRIVATE_KEY_PREFIX)))
  ];
}

/**
 * Decodes a Wallet Import Format (WIF), checking its checksum and prefix.
 *
 * @param wif - The WIF.
 * @param wifPrefix - The WIF prefix. (default: Bitcoin mainnet's `0x80`)
 * @returns The 32-byte private key, the WIF type and the 4-byte checksum.
 * @throws {WIFError} If the checksum, prefix or length is wrong.
 */
export function decodeWIF(
  wif: string, wifPrefix: number = Bitcoin.NETWORKS.mainnet.wifPrefix
): [Uint8Array, WIFType, Uint8Array] {
  let raw: Uint8Array;
  try {
    raw = checkDecode(wif);
  } catch {
    throw new WIFError('Invalid Wallet Import Format (WIF)');
  }
  const prefix = integerToBytes(wifPrefix);
  if (!equalBytes(raw.slice(0, prefix.length), prefix)) {
    throw new WIFError('Invalid Wallet Import Format (WIF) prefix', {
      expected: bytesToString(prefix), got: bytesToString(raw.slice(0, prefix.length))
    });
  }
  const privateKey = raw.slice(prefix.length);
  const checksum = getChecksum(raw);
  if (privateKey.length === 32) return [privateKey, 'wif', checksum];
  if (privateKey.length === 33 && privateKey[32] === COMPRESSED_PRIVATE_KEY_PREFIX) {
    return [privateKey.slice(0, 32), 'wif-compressed', checksum];
  }
  throw new WIFError('Invalid Wallet Import Format (WIF) length', { expected: [32, 33], got: privateKey.length });
}

/**
 * Converts a private key into a Wallet Import Format (WIF).
 *
 * @param privateKey - The 32-byte private key, or its hex string.
 * @param wifType - `'wif'` or `'wif-compressed'`. (default: `'wif-compressed'`)
 * @param cryptocurrency - The cryptocurrency. (default: `Bitcoin`)
 * @param network - The network. (default: `'mainnet'`)
 * @returns The WIF.
 * @throws {WIFError} If the WIF type is wrong.
 */
export function privateKeyToWIF(
  privateKey: Uint8Array | string,
  wifType: WIFType = 'wif-compressed',
  cryptocurrency: typeof ICryptocurrency = Bitcoin,
  network: string = 'mainnet'
): string {
  if (!WIF_TYPES.includes(wifType)) {
    throw new WIFError('Wrong WIF type', { expected: WIF_TYPES, got: wifType });
  }
  const [wif, wifCompressed] = encodeWIF(privateKey, wifPrefixOf(cryptocurrency, network));
  return wifType === 'wif' ? wif : wifCompressed;
}

/**
 * Converts a Wallet Import Format (WIF) into its private key.
 *
 * @param wif - The WIF.
 * @param cryptocurrency - The cryptocurrency. (default: `Bitcoin`)
 * @param network - The network. (default: `'mainnet'`)
 * @returns The private key, as a hex string.
 */
export function wifToPrivateKey(
  wif: string, cryptocurrency: typeof ICryptocurrency = Bitcoin, network: string = 'mainnet'
): string {
  return bytesToString(decodeWIF(wif, wifPrefixOf(cryptocurrency, network))[0]);
}

/**
 * The type of a Wallet Import Format (WIF).
 *
 * @param wif - The WIF.
 * @param cryptocurrency - The cryptocurrency. (default: `Bitcoin`)
 * @param network - The network. (default: `'mainnet'`)
 * @returns `'wif'` or `'wif-compressed'`.
 */
export function getWIFType(
  wif: string, cryptocurrency: typeof ICryptocurrency = Bitcoin, network: string = 'mainnet'
): WIFType {
  return decodeWIF(wif, wifPrefixOf(cryptocurrency, network))[1];
}

/**
 * The checksum of a Wallet Import Format (WIF).
 *
 * @param wif - The WIF.
 * @param cryptocurrency - The cryptocurrency. (default: `Bitcoin`)
 * @param network - The network. (default: `'mainnet'`)
 * @returns The 4-byte checksum, as a hex string.
 */
export function getWIFChecksum(
  wif: string, cryptocurrency: typeof ICryptocurrency = Bitcoin, network: string = 'mainnet'
): string {
  return bytesToString(decodeWIF(wif, wifPrefixOf(cryptocurrency, network))[2]);
}
