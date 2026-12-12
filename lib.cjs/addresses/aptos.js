"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.AptosAddress = void 0;
const index_js_1 = require("../cryptocurrencies/index.js");
const crypto_js_1 = require("../crypto.js");
const index_js_2 = require("../eccs/index.js");
const utils_js_1 = require("../utils.js");
const exceptions_js_1 = require("../exceptions.js");
const address_js_1 = require("./address.js");
/**
 * Class representing Aptos blockchain addresses.
 * Extends the abstract Address class to provide Aptos-specific encoding and decoding.
 */
class AptosAddress extends address_js_1.Address {
    static suffix = (0, utils_js_1.integerToBytes)(index_js_1.Aptos.PARAMS.SUFFIX);
    static addressPrefix = index_js_1.Aptos.PARAMS.ADDRESS_PREFIX;
    /**
     * Returns the name of the address implementation.
     *
     * @returns {string} 'Aptos'
     */
    static getName() {
        return 'Aptos';
    }
    /**
     * Encodes a public key into an Aptos address.
     *
     * @param publicKey The public key to encode (can be Uint8Array, string, or PublicKey object)
     * @throws {AddressError} If the public key is invalid
     * @returns {string} Encoded Aptos address
     */
    static encode(publicKey) {
        const pk = (0, index_js_2.validateAndGetPublicKey)(publicKey, index_js_2.SLIP10Ed25519PublicKey);
        const raw = pk.getRawCompressed().subarray(1);
        const payload = new Uint8Array([...raw, ...this.suffix]);
        const hash = (0, crypto_js_1.sha3_256)(payload);
        return this.addressPrefix + (0, utils_js_1.bytesToString)(hash).replace(/^0+/, '');
    }
    /**
     * Decodes an Aptos address back into its raw public key hash.
     *
     * @param address The Aptos address string to decode
     * @throws {AddressError} If the prefix or length of the address is invalid
     * @returns {string} Raw public key hash as a string
     */
    static decode(address) {
        const prefix = address.slice(0, this.addressPrefix.length);
        if (prefix !== this.addressPrefix) {
            throw new exceptions_js_1.AddressError('Invalid address prefix', {
                expected: this.addressPrefix, got: prefix
            });
        }
        const body = address.slice(this.addressPrefix.length).padStart(64, '0');
        if (body.length !== 64) {
            throw new exceptions_js_1.AddressError('Invalid address length', {
                expected: 64, got: body.length
            });
        }
        return body;
    }
}
exports.AptosAddress = AptosAddress;
//# sourceMappingURL=aptos.js.map