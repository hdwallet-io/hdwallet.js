"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.BITCOIN_ALPHABET = void 0;
exports.encode = encode;
exports.decode = decode;
exports.checkEncode = checkEncode;
exports.checkDecode = checkDecode;
const crypto_js_1 = require("../crypto.js");
const utils_js_1 = require("../utils.js");
/** The Base58 alphabet of Bitcoin, used unless a cryptocurrency has its own (Ripple). */
exports.BITCOIN_ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
/**
 * Encodes bytes in Base58; each leading zero byte becomes the alphabet's first character.
 *
 * @param data - The bytes, or a hex string.
 * @param alphabet - The Base58 alphabet. (default: Bitcoin's)
 * @returns The Base58 string.
 */
function encode(data, alphabet = exports.BITCOIN_ALPHABET) {
    const bytes = (0, utils_js_1.getBytes)(data);
    let value = bytes.reduce((integer, byte) => (integer << BigInt(8)) + BigInt(byte), BigInt(0));
    let encoded = '';
    while (value > BigInt(0)) {
        encoded = alphabet[Number(value % BigInt(58))] + encoded;
        value /= BigInt(58);
    }
    for (const byte of bytes) {
        if (byte !== 0)
            break;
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
function decode(data, alphabet = exports.BITCOIN_ALPHABET) {
    let value = BigInt(0);
    for (const character of data) {
        const digit = alphabet.indexOf(character);
        if (digit < 0)
            throw new Error(`Invalid Base58 character: ${character}`);
        value = value * BigInt(58) + BigInt(digit);
    }
    const bytes = [];
    while (value > BigInt(0)) {
        bytes.unshift(Number(value & BigInt(0xff)));
        value >>= BigInt(8);
    }
    for (const character of data) {
        if (character !== alphabet[0])
            break;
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
function checkEncode(raw, alphabet = exports.BITCOIN_ALPHABET) {
    const bytes = (0, utils_js_1.getBytes)(raw);
    return encode((0, utils_js_1.concatBytes)(bytes, (0, crypto_js_1.getChecksum)(bytes)), alphabet);
}
/**
 * Decodes a Base58Check string, checking its 4-byte checksum.
 *
 * @param data - The Base58Check string.
 * @param alphabet - The Base58 alphabet. (default: Bitcoin's)
 * @returns The bytes, without the checksum.
 * @throws {Error} If the checksum does not match.
 */
function checkDecode(data, alphabet = exports.BITCOIN_ALPHABET) {
    const decoded = decode(data, alphabet);
    const raw = decoded.slice(0, -4);
    if (decoded.length < 4 || !(0, utils_js_1.equalBytes)((0, crypto_js_1.getChecksum)(raw), decoded.slice(-4))) {
        throw new Error('Invalid Base58 checksum');
    }
    return raw;
}
//# sourceMappingURL=base58.js.map