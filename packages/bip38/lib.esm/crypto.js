// SPDX-License-Identifier: MIT
import { ecb } from '@noble/ciphers/aes';
import { scrypt as nobleScrypt, scryptAsync as nobleScryptAsync } from '@noble/hashes/scrypt';
/**
 * Derives a key with scrypt.
 *
 * @param password - The password bytes.
 * @param salt - The salt bytes.
 * @param length - The key length in bytes.
 * @param options - The scrypt cost parameters.
 * @returns The derived key.
 */
export function scrypt(password, salt, length, options) {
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
export function scryptAsync(password, salt, length, options) {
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
export function aesEncrypt(key, data) {
    return ecb(key, { disablePadding: true }).encrypt(data);
}
/**
 * Decrypts one or more 16-byte blocks with AES-256 in ECB mode, without padding.
 *
 * @param key - The 32-byte key.
 * @param data - The blocks to decrypt.
 * @returns The decrypted blocks.
 */
export function aesDecrypt(key, data) {
    return ecb(key, { disablePadding: true }).decrypt(data);
}
/**
 * XORs two byte arrays of the same length.
 *
 * @param a - The first byte array.
 * @param b - The second byte array.
 * @returns A new byte array.
 */
export function xorBytes(a, b) {
    const result = new Uint8Array(a.length);
    for (let index = 0; index < a.length; index++) {
        result[index] = a[index] ^ b[index];
    }
    return result;
}
//# sourceMappingURL=crypto.js.map