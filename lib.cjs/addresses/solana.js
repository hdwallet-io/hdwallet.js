"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.SolanaAddress = void 0;
const index_js_1 = require("../cryptocurrencies/index.js");
const base58_js_1 = require("../libs/base58.js");
const index_js_2 = require("../eccs/index.js");
const utils_js_1 = require("../utils.js");
const exceptions_js_1 = require("../exceptions.js");
const address_js_1 = require("./address.js");
/**
 * Class representing a Solana (SOL) address.
 * Provides encoding and decoding methods for Solana public keys using Base58.
 */
class SolanaAddress extends address_js_1.Address {
    static alphabet = index_js_1.Solana.PARAMS.ALPHABET;
    /**
     * Returns the display name of this address type.
     * @returns {string} Name of the address type ("Solana").
     */
    static getName() {
        return 'Solana';
    }
    /**
     * Encodes a public key into a Solana Base58 address.
     * @param {Uint8Array | string | PublicKey} publicKey - The public key to encode.
     * @returns {string} The Base58-encoded Solana address.
     */
    static encode(publicKey) {
        const pk = (0, index_js_2.validateAndGetPublicKey)(publicKey, index_js_2.SLIP10Ed25519PublicKey);
        return (0, utils_js_1.ensureString)((0, base58_js_1.encode)((0, utils_js_1.getBytes)(pk.getRawCompressed().subarray(1))));
    }
    /**
     * Decodes a Solana Base58 address into the corresponding public key bytes.
     * @param {string} address - The Base58 Solana address to decode.
     * @returns {string} The decoded public key as a string.
     * @throws {AddressError} If the decoded public key has an invalid length or is invalid.
     */
    static decode(address) {
        const publicKey = (0, base58_js_1.decode)(address);
        const expectedLength = index_js_2.SLIP10Ed25519PublicKey.getCompressedLength() - 1;
        if (publicKey.length !== expectedLength) {
            throw new exceptions_js_1.AddressError('Invalid public key length', {
                expected: expectedLength, got: publicKey.length
            });
        }
        if (!index_js_2.SLIP10Ed25519PublicKey.isValidBytes(publicKey)) {
            throw new exceptions_js_1.AddressError(`Invalid SLIP10-Ed25519 public key`);
        }
        return (0, utils_js_1.bytesToString)(publicKey);
    }
}
exports.SolanaAddress = SolanaAddress;
//# sourceMappingURL=solana.js.map