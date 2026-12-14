/**
 * Converts a hex string (with or without `0x`) or bytes into bytes.
 *
 * @param data - A hex string, a byte array, or an array of numbers.
 * @returns The bytes.
 * @throws {TypeError} If a string is not valid hex.
 */
export declare function getBytes(data: Uint8Array | number[] | string | null | undefined): Uint8Array;
/**
 * Reverses the order of bytes.
 *
 * @param data - The bytes.
 * @returns A new, reversed byte array.
 */
export declare function bytesReverse(data: Uint8Array): Uint8Array;
/**
 * Converts bytes into a lowercase hex string; a hex string is returned lowercased.
 *
 * @param data - The bytes or hex string.
 * @returns The hex string.
 */
export declare function bytesToString(data: Uint8Array | string | null | undefined): string;
/**
 * Converts bytes into an unsigned integer.
 *
 * @param data - The bytes.
 * @param endianness - `'big'` or `'little'`. (default: `'big'`)
 * @returns The integer.
 */
export declare function bytesToInteger(data: Uint8Array, endianness?: 'big' | 'little'): bigint;
/**
 * Converts an unsigned integer into bytes.
 *
 * @param data - The integer.
 * @param length - The byte length; the fewest bytes that hold the integer by default.
 * @param endianness - `'big'` or `'little'`. (default: `'big'`)
 * @returns The bytes.
 * @throws {RangeError} If the integer is negative, or does not fit in `length` bytes.
 */
export declare function integerToBytes(data: bigint | number, length?: number, endianness?: 'big' | 'little'): Uint8Array;
/**
 * Joins byte arrays into one.
 *
 * @param chunks - The byte arrays.
 * @returns A new byte array.
 */
export declare function concatBytes(...chunks: Uint8Array[]): Uint8Array;
/**
 * Compares two byte arrays.
 *
 * @param a - The first byte array.
 * @param b - The second byte array.
 * @returns Whether they hold the same bytes.
 */
export declare function equalBytes(a: Uint8Array, b: Uint8Array): boolean;
//# sourceMappingURL=utils.d.ts.map