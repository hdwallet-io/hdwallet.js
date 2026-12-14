"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.NanoAddress = void 0;
const index_js_1 = require("../cryptocurrencies/index.js");
const exceptions_js_1 = require("../exceptions.js");
const base32_js_1 = require("../libs/base32.js");
const crypto_js_1 = require("../crypto.js");
const index_js_2 = require("../eccs/index.js");
const utils_js_1 = require("../utils.js");
const address_js_1 = require("./address.js");
/**
 * Class representing a Nano (formerly RaiBlocks) blockchain address.
 * Supports encoding and decoding using a modified Base32 scheme and Blake2b checksums.
 */
class NanoAddress extends address_js_1.Address {
    static addressPrefix = index_js_1.Nano.PARAMS.ADDRESS_PREFIX;
    static legacyAddressPrefix = index_js_1.Nano.PARAMS.LEGACY_ADDRESS_PREFIX;
    static alphabet = index_js_1.Nano.PARAMS.ALPHABET;
    static payloadPaddingDecoded = (0, utils_js_1.getBytes)(index_js_1.Nano.PARAMS.PAYLOAD_PADDING_DECODED);
    static payloadPaddingEncoded = index_js_1.Nano.PARAMS.PAYLOAD_PADDING_ENCODED;
    /**
     * Returns the display name of this address type.
     * @returns {string} Name of the address type.
     */
    static getName() {
        return 'Nano';
    }
    /**
     * Computes the Nano checksum for a given public key.
     * Uses Blake2b (40-bit) and reverses the byte order.
     *
     * @param {Uint8Array} publicKey - The public key bytes.
     * @returns {Uint8Array} The checksum bytes.
     */
    static computeChecksum(publicKey) {
        return (0, utils_js_1.bytesReverse)((0, crypto_js_1.blake2b40)(publicKey));
    }
    /**
     * Encodes a public key into a Nano address.
     *
     * @param {Uint8Array | string | PublicKey} publicKey - The public key to encode.
     * @returns {string} The encoded Nano address.
     * @throws {AddressError} If the public key is invalid.
     */
    static encode(publicKey) {
        const pk = (0, index_js_2.validateAndGetPublicKey)(publicKey, index_js_2.SLIP10Ed25519Blake2bPublicKey);
        const raw = pk.getRawCompressed().subarray(1);
        const checksum = this.computeChecksum((0, utils_js_1.getBytes)(raw));
        const payload = (0, utils_js_1.concatBytes)(this.payloadPaddingDecoded, raw, checksum);
        const b32 = (0, base32_js_1.encodeNoPadding)((0, utils_js_1.bytesToString)(payload), this.alphabet);
        return this.addressPrefix + b32.slice(this.payloadPaddingEncoded.length);
    }
    /**
     * Decodes a Nano address back into the public key bytes.
     * Verifies the address prefix, Base32 decoding, padding and checksum. The legacy ``xrb_``
     * prefix is accepted, as the Nano node accepts it for the same accounts.
     *
     * @param {string} address - The Nano address to decode.
     * @returns {string} The public key bytes as a string.
     * @throws {AddressError} If the address is invalid or checksum verification fails.
     */
    static decode(address) {
        let body;
        // The legacy "xrb_" prefix is still accepted by the Nano node for the same accounts
        if (address.startsWith(this.legacyAddressPrefix)) {
            body = address.slice(this.legacyAddressPrefix.length);
        }
        else {
            const prefix = address.slice(0, this.addressPrefix.length);
            if (prefix !== this.addressPrefix) {
                throw new exceptions_js_1.AddressError('Invalid prefix', { expected: this.addressPrefix, got: prefix });
            }
            body = address.slice(this.addressPrefix.length);
        }
        const fullEncoded = this.payloadPaddingEncoded + body;
        const decoded = (0, utils_js_1.getBytes)((0, base32_js_1.decode)(fullEncoded, this.alphabet));
        const expectedLen = this.payloadPaddingDecoded.length + index_js_2.SLIP10Ed25519Blake2bPublicKey.getCompressedLength() - 1 + 5;
        if (decoded.length !== expectedLen) {
            throw new exceptions_js_1.AddressError('Invalid decoded length', { expected: expectedLen, got: decoded.length });
        }
        // The first character only carries 1 bit of the public key; its 4 high bits must be zero
        const paddingGot = decoded.subarray(0, this.payloadPaddingDecoded.length);
        if (!(0, utils_js_1.equalBytes)(paddingGot, this.payloadPaddingDecoded)) {
            throw new exceptions_js_1.AddressError('Invalid padding', {
                expected: (0, utils_js_1.bytesToString)(this.payloadPaddingDecoded), got: (0, utils_js_1.bytesToString)(paddingGot)
            });
        }
        const data = decoded.subarray(this.payloadPaddingDecoded.length);
        const pubkey = data.subarray(0, data.length - 5);
        const checksum = data.subarray(-5);
        const gotChecksum = this.computeChecksum(pubkey);
        if (!(0, utils_js_1.equalBytes)(checksum, gotChecksum)) {
            throw new exceptions_js_1.AddressError('Invalid checksum', {
                expected: (0, utils_js_1.bytesToString)(checksum), got: (0, utils_js_1.bytesToString)(gotChecksum)
            });
        }
        if (!index_js_2.SLIP10Ed25519Blake2bPublicKey.isValidBytes(pubkey)) {
            throw new exceptions_js_1.AddressError('Invalid public key');
        }
        return (0, utils_js_1.bytesToString)(pubkey);
    }
}
exports.NanoAddress = NanoAddress;
//# sourceMappingURL=nano.js.map