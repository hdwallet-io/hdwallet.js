"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.AlgorandAddress = void 0;
const index_js_1 = require("../cryptocurrencies/index.js");
const base32_js_1 = require("../libs/base32.js");
const crypto_js_1 = require("../crypto.js");
const index_js_2 = require("../eccs/index.js");
const utils_js_1 = require("../utils.js");
const exceptions_js_1 = require("../exceptions.js");
const address_js_1 = require("./address.js");
/**
 * Class representing Algorand addresses.
 * Extends the abstract Address class to provide Algorand-specific encoding and decoding.
 */
class AlgorandAddress extends address_js_1.Address {
    static checksumLength = index_js_1.Algorand.PARAMS.CHECKSUM_LENGTH;
    /**
     * Returns the name of the address implementation.
     *
     * @returns {string} 'Algorand'
     */
    static getName() {
        return 'Algorand';
    }
    /**
     * Computes the checksum for a given public key.
     * Algorand uses the last 4 bytes of sha512_256 hash of the public key as checksum.
     *
     * @param publicKey The public key bytes to compute checksum for
     * @returns {Uint8Array} 4-byte checksum
     */
    static computeChecksum(publicKey) {
        return (0, crypto_js_1.sha512_256)(publicKey).subarray(-4);
    }
    /**
     * Encodes a public key into an Algorand address.
     *
     * @param publicKey The public key to encode (can be Uint8Array, string, or PublicKey object)
     * @throws {AddressError} If the public key is invalid
     * @returns {string} Encoded Algorand address
     */
    static encode(publicKey) {
        const pk = (0, index_js_2.validateAndGetPublicKey)(publicKey, index_js_2.SLIP10Ed25519PublicKey);
        const raw = pk.getRawCompressed().subarray(1);
        const checksum = this.computeChecksum(raw);
        return (0, base32_js_1.encodeNoPadding)((0, utils_js_1.bytesToString)((0, utils_js_1.concatBytes)(raw, checksum)));
    }
    /**
     * Decodes an Algorand address back into its raw public key.
     *
     * @param address The Algorand address string to decode
     * @throws {AddressError} If the decoded length is invalid, checksum does not match, or public key is invalid
     * @returns {string} Raw public key as a string
     */
    static decode(address) {
        const decoded = (0, utils_js_1.getBytes)((0, base32_js_1.decode)(address));
        const expectedLength = index_js_2.SLIP10Ed25519PublicKey.getCompressedLength() - 1 + this.checksumLength;
        if (decoded.length !== expectedLength) {
            throw new exceptions_js_1.AddressError('Invalid decoded length', {
                expected: expectedLength, got: decoded.length
            });
        }
        const pubkey = decoded.subarray(0, decoded.length - this.checksumLength);
        const checksum = decoded.subarray(-this.checksumLength);
        const gotChecksum = this.computeChecksum(pubkey);
        if (!(0, utils_js_1.equalBytes)(checksum, gotChecksum)) {
            throw new exceptions_js_1.AddressError('Invalid checksum', {
                expected: (0, utils_js_1.bytesToString)(checksum), got: (0, utils_js_1.bytesToString)(gotChecksum)
            });
        }
        if (!index_js_2.SLIP10Ed25519PublicKey.isValidBytes(pubkey)) {
            throw new exceptions_js_1.AddressError('Invalid public key');
        }
        return (0, utils_js_1.bytesToString)(pubkey);
    }
}
exports.AlgorandAddress = AlgorandAddress;
//# sourceMappingURL=algorand.js.map