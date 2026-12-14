// SPDX-License-Identifier: MIT

import { ecb } from '@noble/ciphers/aes';
import { ripemd160 as nobleRipemd160 } from '@noble/hashes/legacy';
import { scrypt as nobleScrypt, scryptAsync as nobleScryptAsync } from '@noble/hashes/scrypt';
import { sha256 as nobleSha256 } from '@noble/hashes/sha2';

import { getBytes } from './utils.js';

/**
 * Hashes with RIPEMD-160.
 *
 * @param data - The bytes, or a hex string.
 * @returns The 20-byte hash.
 */
export function ripemd160(data: Uint8Array | string): Uint8Array {
  return nobleRipemd160(getBytes(data));
}

/**
 * Hashes with SHA-256.
 *
 * @param data - The bytes, or a hex string.
 * @returns The 32-byte hash.
 */
export function sha256(data: Uint8Array | string): Uint8Array {
  return nobleSha256(getBytes(data));
}

/**
 * Hashes twice with SHA-256.
 *
 * @param data - The bytes, or a hex string.
 * @returns The 32-byte hash.
 */
export function doubleSha256(data: Uint8Array | string): Uint8Array {
  return sha256(sha256(data));
}

/**
 * The checksum of Base58Check: the first 4 bytes of the double SHA-256.
 *
 * @param data - The bytes, or a hex string.
 * @returns The 4-byte checksum.
 */
export function getChecksum(data: Uint8Array | string): Uint8Array {
  return doubleSha256(data).slice(0, 4);
}

/**
 * Hashes with SHA-256 and then RIPEMD-160, as for a P2PKH address.
 *
 * @param data - The bytes, or a hex string.
 * @returns The 20-byte hash.
 */
export function hash160(data: Uint8Array | string): Uint8Array {
  return ripemd160(sha256(data));
}

/** Cost parameters of scrypt; BIP38 uses N=16384, r=8, p=8 for the passphrase and N=1024, r=1, p=1 for the pass point. */
export interface ScryptOptions {
  N: number;
  r: number;
  p: number;
  /** Called with a value from 0 to 1 while the key is derived (async only). */
  onProgress?: (progress: number) => void;
}

/**
 * Derives a key with scrypt.
 *
 * @param password - The password bytes.
 * @param salt - The salt bytes.
 * @param length - The key length in bytes.
 * @param options - The scrypt cost parameters.
 * @returns The derived key.
 */
export function scrypt(
  password: Uint8Array, salt: Uint8Array, length: number, options: ScryptOptions
): Uint8Array {
  return nobleScrypt(password, salt, { N: options.N, r: options.r, p: options.p, dkLen: length });
}

/**
 * Derives a key with scrypt in chunks, reporting progress. Its pauses only let other promises
 * run, not the browser draw, so a page should call it from a Web Worker to stay responsive.
 *
 * @param password - The password bytes.
 * @param salt - The salt bytes.
 * @param length - The key length in bytes.
 * @param options - The scrypt cost parameters and an optional progress callback.
 * @returns The derived key.
 */
export function scryptAsync(
  password: Uint8Array, salt: Uint8Array, length: number, options: ScryptOptions
): Promise<Uint8Array> {
  return nobleScryptAsync(password, salt, {
    N: options.N, r: options.r, p: options.p, dkLen: length, onProgress: options.onProgress
  });
}

/**
 * Encrypts one or more 16-byte blocks with AES-256 in ECB mode, without padding.
 *
 * @param key - The 32-byte key.
 * @param data - The blocks to encrypt.
 * @returns The encrypted blocks.
 */
export function aesEncrypt(key: Uint8Array, data: Uint8Array): Uint8Array {
  return ecb(key, { disablePadding: true }).encrypt(data);
}

/**
 * Decrypts one or more 16-byte blocks with AES-256 in ECB mode, without padding.
 *
 * @param key - The 32-byte key.
 * @param data - The blocks to decrypt.
 * @returns The decrypted blocks.
 */
export function aesDecrypt(key: Uint8Array, data: Uint8Array): Uint8Array {
  return ecb(key, { disablePadding: true }).decrypt(data);
}

/**
 * XORs two byte arrays of the same length.
 *
 * @param a - The first byte array.
 * @param b - The second byte array.
 * @returns A new byte array.
 */
export function xorBytes(a: Uint8Array, b: Uint8Array): Uint8Array {
  const result = new Uint8Array(a.length);
  for (let index = 0; index < a.length; index++) {
    result[index] = a[index] ^ b[index];
  }
  return result;
}
