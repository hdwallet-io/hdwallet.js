"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.ripemd160 = ripemd160;
exports.sha256 = sha256;
exports.doubleSha256 = doubleSha256;
exports.getChecksum = getChecksum;
exports.hash160 = hash160;
exports.scrypt = scrypt;
exports.scryptAsync = scryptAsync;
exports.aesEncrypt = aesEncrypt;
exports.aesDecrypt = aesDecrypt;
exports.xorBytes = xorBytes;
const aes_1 = require("@noble/ciphers/aes");
const legacy_1 = require("@noble/hashes/legacy");
const scrypt_1 = require("@noble/hashes/scrypt");
const sha2_1 = require("@noble/hashes/sha2");
const utils_js_1 = require("./utils.js");
/**
 * Hashes with RIPEMD-160.
 *
 * @param data - The bytes, or a hex string.
 * @returns The 20-byte hash.
 */
function ripemd160(data) {
    return (0, legacy_1.ripemd160)((0, utils_js_1.getBytes)(data));
}
/**
 * Hashes with SHA-256.
 *
 * @param data - The bytes, or a hex string.
 * @returns The 32-byte hash.
 */
function sha256(data) {
    return (0, sha2_1.sha256)((0, utils_js_1.getBytes)(data));
}
/**
 * Hashes twice with SHA-256.
 *
 * @param data - The bytes, or a hex string.
 * @returns The 32-byte hash.
 */
function doubleSha256(data) {
    return sha256(sha256(data));
}
/**
 * The checksum of Base58Check: the first 4 bytes of the double SHA-256.
 *
 * @param data - The bytes, or a hex string.
 * @returns The 4-byte checksum.
 */
function getChecksum(data) {
    return doubleSha256(data).slice(0, 4);
}
/**
 * Hashes with SHA-256 and then RIPEMD-160, as for a P2PKH address.
 *
 * @param data - The bytes, or a hex string.
 * @returns The 20-byte hash.
 */
function hash160(data) {
    return ripemd160(sha256(data));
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
function scrypt(password, salt, length, options) {
    return (0, scrypt_1.scrypt)(password, salt, { N: options.N, r: options.r, p: options.p, dkLen: length });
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
function scryptAsync(password, salt, length, options) {
    return (0, scrypt_1.scryptAsync)(password, salt, {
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
function aesEncrypt(key, data) {
    return (0, aes_1.ecb)(key, { disablePadding: true }).encrypt(data);
}
/**
 * Decrypts one or more 16-byte blocks with AES-256 in ECB mode, without padding.
 *
 * @param key - The 32-byte key.
 * @param data - The blocks to decrypt.
 * @returns The decrypted blocks.
 */
function aesDecrypt(key, data) {
    return (0, aes_1.ecb)(key, { disablePadding: true }).decrypt(data);
}
/**
 * XORs two byte arrays of the same length.
 *
 * @param a - The first byte array.
 * @param b - The second byte array.
 * @returns A new byte array.
 */
function xorBytes(a, b) {
    const result = new Uint8Array(a.length);
    for (let index = 0; index < a.length; index++) {
        result[index] = a[index] ^ b[index];
    }
    return result;
}
//# sourceMappingURL=crypto.js.map