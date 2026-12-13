// SPDX-License-Identifier: MIT

import { ecb } from '@noble/ciphers/aes';
import { scrypt as nobleScrypt, scryptAsync as nobleScryptAsync } from '@noble/hashes/scrypt';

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
 * Derives a key with scrypt without blocking the event loop, so a browser page stays responsive.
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
