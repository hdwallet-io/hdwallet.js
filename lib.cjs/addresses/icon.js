"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.IconAddress = void 0;
const index_js_1 = require("../cryptocurrencies/index.js");
const index_js_2 = require("../eccs/index.js");
const crypto_js_1 = require("../crypto.js");
const utils_js_1 = require("../utils.js");
const address_js_1 = require("./address.js");
const exceptions_js_1 = require("../exceptions.js");
/**
 * Class representing Icon blockchain addresses.
 * Handles encoding and decoding of addresses using SHA3-256 hashing of the public key.
 */
class IconAddress extends address_js_1.Address {
    static addressPrefix = index_js_1.Icon.PARAMS.ADDRESS_PREFIX;
    static keyHashLength = index_js_1.Icon.PARAMS.KEY_HASH_LENGTH;
    /**
     * Returns the name of the address implementation.
     * @returns {string} 'Icon'
     */
    static getName() {
        return 'Icon';
    }
    /**
     * Encodes a public key into an Icon address.
     * @param {Uint8Array | string | PublicKey} publicKey - The public key to encode.
     * @returns {string} The encoded Icon address.
     */
    static encode(publicKey) {
        const pk = (0, index_js_2.validateAndGetPublicKey)(publicKey, index_js_2.SLIP10Secp256k1PublicKey);
        const raw = pk.getRawUncompressed().slice(1); // Remove prefix byte (0x04)
        const hash = (0, crypto_js_1.sha3_256)(raw).slice(-this.keyHashLength);
        return this.addressPrefix + (0, utils_js_1.bytesToString)(hash);
    }
    /**
     * Decodes an Icon address back into the key hash.
     * @param {string} address - The Icon address to decode.
     * @returns {string} The decoded key hash.
     * @throws {AddressError} If the address prefix or length is invalid.
     */
    static decode(address) {
        const prefix = this.addressPrefix;
        if (!address.startsWith(prefix)) {
            throw new exceptions_js_1.AddressError('Invalid prefix', {
                expected: prefix, got: address.slice(0, prefix.length)
            });
        }
        const withoutPrefix = address.slice(prefix.length);
        const keyHash = (0, utils_js_1.getBytes)(withoutPrefix);
        if (keyHash.length !== this.keyHashLength) {
            throw new exceptions_js_1.AddressError('Invalid length', {
                expected: this.keyHashLength, got: keyHash.length
            });
        }
        return (0, utils_js_1.bytesToString)(keyHash);
    }
}
exports.IconAddress = IconAddress;
//# sourceMappingURL=icon.js.map