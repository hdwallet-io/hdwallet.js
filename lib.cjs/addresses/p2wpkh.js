"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.P2WPKHAddress = void 0;
const segwit_bech32_js_1 = require("../libs/segwit-bech32.js");
const consts_js_1 = require("../consts.js");
const index_js_1 = require("../eccs/index.js");
const index_js_2 = require("../cryptocurrencies/index.js");
const crypto_js_1 = require("../crypto.js");
const utils_js_1 = require("../utils.js");
const address_js_1 = require("./address.js");
const exceptions_js_1 = require("../exceptions.js");
/**
 * Class representing a P2WPKH (Pay-to-Witness-Public-Key-Hash) Bitcoin address.
 * Implements native SegWit address encoding and decoding.
 */
class P2WPKHAddress extends address_js_1.Address {
    static hrp = index_js_2.Bitcoin.NETWORKS.MAINNET.HRP;
    static witnessVersion = index_js_2.Bitcoin.NETWORKS.MAINNET.WITNESS_VERSIONS.P2WPKH;
    static witnessProgramLength = 20;
    /**
     * Returns the display name of this address type.
     * @returns {string} Name of the address type ("P2WPKH").
     */
    static getName() {
        return 'P2WPKH';
    }
    /**
     * Encodes a public key into a native SegWit P2WPKH address.
     * The public key is hashed (RIPEMD160(SHA256(pubKey))) and then encoded in Bech32 format.
     *
     * @param {Uint8Array | string | PublicKey} publicKey - Public key to encode.
     * @param {AddressOptionsInterface} options - Optional parameters including HRP, public key type, and witness version.
     * @returns {string} Bech32 encoded P2WPKH address.
     */
    static encode(publicKey, options = {
        hrp: this.hrp,
        publicKeyType: consts_js_1.PUBLIC_KEY_TYPES.COMPRESSED,
        witnessVersion: this.witnessVersion
    }) {
        const pk = (0, index_js_1.validateAndGetPublicKey)(publicKey, index_js_1.SLIP10Secp256k1PublicKey);
        const rawPubBytes = options.publicKeyType === consts_js_1.PUBLIC_KEY_TYPES.UNCOMPRESSED
            ? pk.getRawUncompressed() : pk.getRawCompressed();
        const pubKeyHash = (0, crypto_js_1.hash160)(rawPubBytes);
        const hrp = options.hrp ?? this.hrp;
        const witnessVersion = options.witnessVersion ?? this.witnessVersion;
        return (0, utils_js_1.ensureString)((0, segwit_bech32_js_1.segwitEncode)(hrp, witnessVersion, pubKeyHash));
    }
    /**
     * Decodes a native SegWit P2WPKH address back into the public key hash.
     *
     * @param {string} address - Bech32 encoded P2WPKH address.
     * @param {AddressOptionsInterface} options - Optional HRP for decoding.
     * @returns {string} Public key hash as a string.
     * @throws {AddressError} If the address fails to decode.
     */
    static decode(address, options = { hrp: this.hrp }) {
        const hrp = options.hrp ?? this.hrp;
        const [witnessVersion, decoded] = (0, segwit_bech32_js_1.segwitDecode)(hrp, address);
        if (!decoded) {
            throw new exceptions_js_1.AddressError('Invalid SegWit address');
        }
        if (witnessVersion !== this.witnessVersion) {
            throw new exceptions_js_1.AddressError(`Invalid witness version (expected: ${this.witnessVersion}, got: ${witnessVersion})`);
        }
        if (decoded.length !== this.witnessProgramLength) {
            throw new exceptions_js_1.AddressError(`Invalid length (expected: ${this.witnessProgramLength}, got: ${decoded.length})`);
        }
        return (0, utils_js_1.bytesToString)(decoded);
    }
}
exports.P2WPKHAddress = P2WPKHAddress;
//# sourceMappingURL=p2wpkh.js.map