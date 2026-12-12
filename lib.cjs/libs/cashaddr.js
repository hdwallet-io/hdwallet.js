"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.HASH_SIZES = void 0;
exports.cashaddrEncode = cashaddrEncode;
exports.cashaddrDecode = cashaddrDecode;
/**
 * CashAddr address format, as specified in
 * https://github.com/bitcoincashorg/bitcoincash.org/blob/master/spec/cashaddr.md
 */
const bech32_js_1 = require("./bech32.js");
// The CashAddr checksum is 40 bits, beyond the 32-bit bitwise operators, so it uses BigInt
const GENERATOR = [0x98f2bc8e61n, 0x79b76d99e2n, 0xf33e5fb3c4n, 0xae2eabe2a8n, 0x1e4f43e470n];
// Hash size in bytes, indexed by the 3 size bits of the version byte
exports.HASH_SIZES = [20, 24, 28, 32, 40, 48, 56, 64];
/**
 * Computes the CashAddr checksum.
 * @param {number[]} values - The 5-bit values to checksum.
 * @returns {bigint} The 40-bit checksum.
 */
function cashaddrPolymod(values) {
    let chk = 1n;
    for (const value of values) {
        const top = chk >> 35n;
        chk = ((chk & 0x07ffffffffn) << 5n) ^ BigInt(value);
        for (let i = 0; i < 5; i++) {
            if ((top >> BigInt(i)) & 1n) {
                chk ^= GENERATOR[i];
            }
        }
    }
    return chk ^ 1n;
}
/**
 * Expands the prefix into values for checksum computation.
 * @param {string} prefix - The CashAddr prefix.
 * @returns {number[]} The lower 5 bits of each character, followed by a zero separator.
 */
function cashaddrPrefixExpand(prefix) {
    return [...prefix].map((char) => char.charCodeAt(0) & 0x1f).concat([0]);
}
/**
 * Checks the reserved bit and that the size bits match the hash length.
 * @param {number} version - The version byte.
 * @param {number} payloadLength - The hash length in bytes.
 * @throws {Error} If the reserved bit is set or the size bits don't match the hash length.
 */
function validateVersion(version, payloadLength) {
    if (version & 0x80) {
        throw new Error('Invalid CashAddr version byte, the most significant bit is reserved and must be 0');
    }
    if (exports.HASH_SIZES[version & 0x07] !== payloadLength) {
        throw new Error(`Invalid CashAddr hash size (expected: ${exports.HASH_SIZES[version & 0x07]}, got: ${payloadLength})`);
    }
}
/**
 * Encodes a version byte and hash payload into a CashAddr address.
 * @param {string} prefix - The CashAddr prefix, e.g. "bitcoincash".
 * @param {number} version - The version byte.
 * @param {Uint8Array} payload - The hash payload.
 * @returns {string} The CashAddr address with its prefix.
 */
function cashaddrEncode(prefix, version, payload) {
    validateVersion(version, payload.length);
    const data = (0, bech32_js_1.convertBits)([version, ...payload], 8, 5);
    const polymod = cashaddrPolymod([...cashaddrPrefixExpand(prefix), ...data, 0, 0, 0, 0, 0, 0, 0, 0]);
    const checksum = Array.from({ length: 8 }, (_, i) => Number((polymod >> BigInt(5 * (7 - i))) & 0x1fn));
    return prefix + ':' + [...data, ...checksum].map((value) => bech32_js_1.CHARSET[value]).join('');
}
/**
 * Decodes a CashAddr address into its prefix, version byte and hash payload.
 *
 * The address may omit its prefix, in which case the expected prefix is required,
 * since the checksum covers it. Mixed case addresses are rejected.
 *
 * @param {string} address - The CashAddr address, with or without its prefix.
 * @param {string} [prefix] - The expected prefix.
 * @returns {[string, number, Uint8Array]} The prefix, version byte and hash payload.
 * @throws {Error} If the case, prefix, characters, checksum, version byte or hash size is invalid.
 */
function cashaddrDecode(address, prefix) {
    if (address.toLowerCase() !== address && address.toUpperCase() !== address) {
        throw new Error('Invalid CashAddr, mixed upper and lower case');
    }
    address = address.toLowerCase();
    let addressPrefix, dataPart;
    if (address.includes(':')) {
        const index = address.indexOf(':');
        addressPrefix = address.slice(0, index);
        dataPart = address.slice(index + 1);
        if (prefix !== undefined && addressPrefix !== prefix.toLowerCase()) {
            throw new Error(`Invalid CashAddr prefix (expected: ${prefix.toLowerCase()}, got: ${addressPrefix})`);
        }
    }
    else if (prefix !== undefined) {
        addressPrefix = prefix.toLowerCase();
        dataPart = address;
    }
    else {
        throw new Error('CashAddr without a prefix needs the expected prefix to verify its checksum');
    }
    if (!dataPart || ![...dataPart].every((char) => bech32_js_1.CHARSET.includes(char))) {
        throw new Error('Invalid CashAddr characters');
    }
    const data = [...dataPart].map((char) => bech32_js_1.CHARSET.indexOf(char));
    if (data.length <= 8 || cashaddrPolymod([...cashaddrPrefixExpand(addressPrefix), ...data]) !== 0n) {
        throw new Error('Invalid CashAddr checksum');
    }
    const decoded = (0, bech32_js_1.convertBits)(data.slice(0, -8), 5, 8, false);
    if (decoded === null || decoded.length < 2) {
        throw new Error('Invalid CashAddr data');
    }
    const version = decoded[0];
    const payload = new Uint8Array(decoded.slice(1));
    validateVersion(version, payload.length);
    return [addressPrefix, version, payload];
}
//# sourceMappingURL=cashaddr.js.map