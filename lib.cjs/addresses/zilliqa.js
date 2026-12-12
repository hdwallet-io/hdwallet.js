"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZilliqaAddress = void 0;
const bech32_js_1 = require("../libs/bech32.js");
const index_js_1 = require("../eccs/index.js");
const index_js_2 = require("../cryptocurrencies/index.js");
const crypto_js_1 = require("../crypto.js");
const utils_js_1 = require("../utils.js");
const address_js_1 = require("./address.js");
const exceptions_js_1 = require("../exceptions.js");
/**
 * Class representing a Zilliqa blockchain address.
 * Uses Bech32 encoding for addresses and derives addresses from the compressed public key.
 */
class ZilliqaAddress extends address_js_1.Address {
    static hrp = index_js_2.Zilliqa.NETWORKS.MAINNET.HRP;
    /**
     * Returns the display name of this address type.
     * @returns {string} The string "Zilliqa".
     */
    static getName() {
        return 'Zilliqa';
    }
    /**
     * Encodes a public key into a Bech32 Zilliqa address.
     * @param {Uint8Array | string | PublicKey} publicKey - The public key to encode.
     * @param {AddressOptionsInterface} [options] - Optional encoding parameters, such as HRP.
     * @returns {string} The Bech32-encoded Zilliqa address.
     * @throws {AddressError} If encoding fails.
     */
    static encode(publicKey, options = {
        hrp: this.hrp
    }) {
        const pk = (0, index_js_1.validateAndGetPublicKey)(publicKey, index_js_1.SLIP10Secp256k1PublicKey);
        const hash = (0, crypto_js_1.sha256)(pk.getRawCompressed()).slice(-20);
        const hrp = options.hrp ?? this.hrp;
        const encoded = (0, bech32_js_1.bech32Encode)(hrp, hash);
        if (!encoded) {
            throw new exceptions_js_1.AddressError('Failed to encode Bech32 Zilliqa address');
        }
        return encoded;
    }
    /**
     * Decodes a Bech32 Zilliqa address back into its public key hash.
     * @param {string} address - The Bech32-encoded Zilliqa address to decode.
     * @param {AddressOptionsInterface} [options] - Optional decoding parameters, such as HRP.
     * @returns {string} The public key hash in byte string format.
     * @throws {AddressError} If decoding fails or the address length is invalid.
     */
    static decode(address, options = {
        hrp: this.hrp
    }) {
        const hrp = options.hrp ?? this.hrp;
        const [gotHrp, data] = (0, bech32_js_1.bech32Decode)(hrp, address);
        if (!gotHrp || !data) {
            throw new exceptions_js_1.AddressError('Failed to decode Bech32 Zilliqa address');
        }
        if (data.length !== 20) {
            throw new exceptions_js_1.AddressError('Invalid address length', {
                expected: 20, got: data.length
            });
        }
        return (0, utils_js_1.bytesToString)(data);
    }
}
exports.ZilliqaAddress = ZilliqaAddress;
//# sourceMappingURL=zilliqa.js.map