/**
 * Hashes with RIPEMD-160.
 *
 * @param data - The bytes, or a hex string.
 * @returns The 20-byte hash.
 */
export declare function ripemd160(data: Uint8Array | string): Uint8Array;
/**
 * Hashes with SHA-256.
 *
 * @param data - The bytes, or a hex string.
 * @returns The 32-byte hash.
 */
export declare function sha256(data: Uint8Array | string): Uint8Array;
/**
 * Hashes twice with SHA-256.
 *
 * @param data - The bytes, or a hex string.
 * @returns The 32-byte hash.
 */
export declare function doubleSha256(data: Uint8Array | string): Uint8Array;
/**
 * The checksum of Base58Check: the first 4 bytes of the double SHA-256.
 *
 * @param data - The bytes, or a hex string.
 * @returns The 4-byte checksum.
 */
export declare function getChecksum(data: Uint8Array | string): Uint8Array;
/**
 * Hashes with SHA-256 and then RIPEMD-160, as for a P2PKH address.
 *
 * @param data - The bytes, or a hex string.
 * @returns The 20-byte hash.
 */
export declare function hash160(data: Uint8Array | string): Uint8Array;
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
export declare function scrypt(password: Uint8Array, salt: Uint8Array, length: number, options: ScryptOptions): Uint8Array;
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
export declare function scryptAsync(password: Uint8Array, salt: Uint8Array, length: number, options: ScryptOptions): Promise<Uint8Array>;
/**
 * Encrypts one or more 16-byte blocks with AES-256 in ECB mode, without padding.
 *
 * @param key - The 32-byte key.
 * @param data - The blocks to encrypt.
 * @returns The encrypted blocks.
 */
export declare function aesEncrypt(key: Uint8Array, data: Uint8Array): Uint8Array;
/**
 * Decrypts one or more 16-byte blocks with AES-256 in ECB mode, without padding.
 *
 * @param key - The 32-byte key.
 * @param data - The blocks to decrypt.
 * @returns The decrypted blocks.
 */
export declare function aesDecrypt(key: Uint8Array, data: Uint8Array): Uint8Array;
/**
 * XORs two byte arrays of the same length.
 *
 * @param a - The first byte array.
 * @param b - The second byte array.
 * @returns A new byte array.
 */
export declare function xorBytes(a: Uint8Array, b: Uint8Array): Uint8Array;
//# sourceMappingURL=crypto.d.ts.map