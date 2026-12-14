// SPDX-License-Identifier: MIT

import { getChecksum } from '../crypto.js';
import { concatBytes, equalBytes, getBytes } from '../utils.js';

/** The Base58 alphabet of Bitcoin, used unless a cryptocurrency has its own (Ripple). */
export const BITCOIN_ALPHABET: string = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';

/**
 * Encodes bytes in Base58; each leading zero byte becomes the alphabet's first character.
 *
 * @param data - The bytes, or a hex string.
 * @param alphabet - The Base58 alphabet. (default: Bitcoin's)
 * @returns The Base58 string.
 */
export function encode(data: Uint8Array | string, alphabet: string = BITCOIN_ALPHABET): string {
  const bytes = getBytes(data);
  let value = bytes.reduce((integer: bigint, byte: number) => (integer << BigInt(8)) + BigInt(byte), BigInt(0));
  let encoded = '';
  while (value > BigInt(0)) {
    encoded = alphabet[Number(value % BigInt(58))] + encoded;
    value /= BigInt(58);
  }
  for (const byte of bytes) {
    if (byte !== 0) break;
    encoded = alphabet[0] + encoded;
  }
  return encoded;
}

/**
 * Decodes a Base58 string into bytes.
 *
 * @param data - The Base58 string.
 * @param alphabet - The Base58 alphabet. (default: Bitcoin's)
 * @returns The bytes.
 * @throws {Error} If the string has a character outside the alphabet.
 */
export function decode(data: string, alphabet: string = BITCOIN_ALPHABET): Uint8Array {
  let value = BigInt(0);
  for (const character of data) {
    const digit = alphabet.indexOf(character);
    if (digit < 0) throw new Error(`Invalid Base58 character: ${character}`);
    value = value * BigInt(58) + BigInt(digit);
  }
  const bytes: number[] = [];
  while (value > BigInt(0)) {
    bytes.unshift(Number(value & BigInt(0xff)));
    value >>= BigInt(8);
  }
  for (const character of data) {
    if (character !== alphabet[0]) break;
    bytes.unshift(0);
  }
  return new Uint8Array(bytes);
}

/**
 * Encodes bytes in Base58 with a 4-byte checksum (Base58Check).
 *
 * @param raw - The bytes, or a hex string.
 * @param alphabet - The Base58 alphabet. (default: Bitcoin's)
 * @returns The Base58Check string.
 */
export function checkEncode(raw: Uint8Array | string, alphabet: string = BITCOIN_ALPHABET): string {
  const bytes = getBytes(raw);
  return encode(concatBytes(bytes, getChecksum(bytes)), alphabet);
}

/**
 * Decodes a Base58Check string, checking its 4-byte checksum.
 *
 * @param data - The Base58Check string.
 * @param alphabet - The Base58 alphabet. (default: Bitcoin's)
 * @returns The bytes, without the checksum.
 * @throws {Error} If the checksum does not match.
 */
export function checkDecode(data: string, alphabet: string = BITCOIN_ALPHABET): Uint8Array {
  const decoded = decode(data, alphabet);
  const raw = decoded.slice(0, -4);
  if (decoded.length < 4 || !equalBytes(getChecksum(raw), decoded.slice(-4))) {
    throw new Error('Invalid Base58 checksum');
  }
  return raw;
}
