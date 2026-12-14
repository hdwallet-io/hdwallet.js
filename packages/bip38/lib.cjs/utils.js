"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBytes = getBytes;
exports.bytesReverse = bytesReverse;
exports.bytesToString = bytesToString;
exports.bytesToInteger = bytesToInteger;
exports.integerToBytes = integerToBytes;
exports.concatBytes = concatBytes;
exports.equalBytes = equalBytes;
/**
 * Converts a hex string (with or without `0x`) or bytes into bytes.
 *
 * @param data - A hex string, a byte array, or an array of numbers.
 * @returns The bytes.
 * @throws {TypeError} If a string is not valid hex.
 */
function getBytes(data) {
    if (data == null)
        return new Uint8Array();
    if (data instanceof Uint8Array)
        return data;
    if (Array.isArray(data))
        return new Uint8Array(data);
    const hex = data.startsWith('0x') || data.startsWith('0X') ? data.slice(2) : data;
    if (hex.length % 2 !== 0 || !/^[0-9a-fA-F]*$/.test(hex)) {
        throw new TypeError(`Invalid hex string: ${data}`);
    }
    const bytes = new Uint8Array(hex.length / 2);
    for (let index = 0; index < bytes.length; index++) {
        bytes[index] = parseInt(hex.slice(index * 2, index * 2 + 2), 16);
    }
    return bytes;
}
/**
 * Reverses the order of bytes.
 *
 * @param data - The bytes.
 * @returns A new, reversed byte array.
 */
function bytesReverse(data) {
    return getBytes(data).slice().reverse();
}
/**
 * Converts bytes into a lowercase hex string; a hex string is returned lowercased.
 *
 * @param data - The bytes or hex string.
 * @returns The hex string.
 */
function bytesToString(data) {
    if (data == null)
        return '';
    if (typeof data === 'string')
        return bytesToString(getBytes(data));
    return Array.from(data, (byte) => byte.toString(16).padStart(2, '0')).join('');
}
/**
 * Converts bytes into an unsigned integer.
 *
 * @param data - The bytes.
 * @param endianness - `'big'` or `'little'`. (default: `'big'`)
 * @returns The integer.
 */
function bytesToInteger(data, endianness = 'big') {
    const bytes = endianness === 'little' ? bytesReverse(data) : data;
    return bytes.reduce((integer, byte) => (integer << BigInt(8)) + BigInt(byte), BigInt(0));
}
/**
 * Converts an unsigned integer into bytes.
 *
 * @param data - The integer.
 * @param length - The byte length; the fewest bytes that hold the integer by default.
 * @param endianness - `'big'` or `'little'`. (default: `'big'`)
 * @returns The bytes.
 * @throws {RangeError} If the integer is negative, or does not fit in `length` bytes.
 */
function integerToBytes(data, length, endianness = 'big') {
    let value = BigInt(data);
    if (value < BigInt(0))
        throw new RangeError(`Cannot convert a negative integer: ${value}`);
    const bytes = [];
    while (value > BigInt(0)) {
        bytes.unshift(Number(value & BigInt(0xff)));
        value >>= BigInt(8);
    }
    if (bytes.length === 0)
        bytes.push(0);
    if (length !== undefined) {
        if (bytes.length > length)
            throw new RangeError(`Integer ${data} does not fit in ${length} bytes`);
        while (bytes.length < length)
            bytes.unshift(0);
    }
    const result = new Uint8Array(bytes);
    return endianness === 'little' ? bytesReverse(result) : result;
}
/**
 * Joins byte arrays into one.
 *
 * @param chunks - The byte arrays.
 * @returns A new byte array.
 */
function concatBytes(...chunks) {
    const result = new Uint8Array(chunks.reduce((length, chunk) => length + chunk.length, 0));
    let offset = 0;
    for (const chunk of chunks) {
        result.set(chunk, offset);
        offset += chunk.length;
    }
    return result;
}
/**
 * Compares two byte arrays.
 *
 * @param a - The first byte array.
 * @param b - The second byte array.
 * @returns Whether they hold the same bytes.
 */
function equalBytes(a, b) {
    if (a.length !== b.length)
        return false;
    return a.every((byte, index) => byte === b[index]);
}
//# sourceMappingURL=utils.js.map