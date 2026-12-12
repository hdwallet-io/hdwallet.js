"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.P2PKHAddress = void 0;
const base58_js_1 = require("../libs/base58.js");
const consts_js_1 = require("../consts.js");
const index_js_1 = require("../eccs/index.js");
const index_js_2 = require("../cryptocurrencies/index.js");
const utils_js_1 = require("../utils.js");
const crypto_js_1 = require("../crypto.js");
const address_js_1 = require("./address.js");
const exceptions_js_1 = require("../exceptions.js");
/**
 * Class representing a Bitcoin P2PKH (Pay-to-PubKey-Hash) address.
 * Provides methods for encoding public keys to P2PKH addresses and decoding P2PKH addresses back to the public key hash.
 */
class P2PKHAddress extends address_js_1.Address {
    static publicKeyAddressPrefix = index_js_2.Bitcoin.NETWORKS.MAINNET.PUBLIC_KEY_ADDRESS_PREFIX;
    static alphabet = index_js_2.Bitcoin.PARAMS.ALPHABET;
    /**
     * Returns the display name of this address type.
     * @returns {string} Name of the address type ("P2PKH").
     */
    static getName() {
        return 'P2PKH';
    }
    /**
     * Encodes a public key into a Bitcoin P2PKH address.
     *
     * @param {Uint8Array | string | PublicKey} publicKey - The public key to encode.
     * @param {AddressOptionsInterface} options - Optional encoding options:
     *   - publicKeyAddressPrefix: prefix byte for the address
     *   - publicKeyType: whether to use compressed or uncompressed public key
     *   - alphabet: Base58 alphabet
     * @returns {string} Base58-encoded P2PKH address.
     */
    static encode(publicKey, options = {
        publicKeyAddressPrefix: this.publicKeyAddressPrefix,
        publicKeyType: consts_js_1.PUBLIC_KEY_TYPES.COMPRESSED,
        alphabet: this.alphabet
    }) {
        const prefixValue = options.publicKeyAddressPrefix ?? this.publicKeyAddressPrefix;
        const prefixBytes = (0, utils_js_1.integerToBytes)(prefixValue);
        const pk = (0, index_js_1.validateAndGetPublicKey)(publicKey, index_js_1.SLIP10Secp256k1PublicKey);
        const rawPubBytes = options.publicKeyType === consts_js_1.PUBLIC_KEY_TYPES.UNCOMPRESSED
            ? pk.getRawUncompressed() : pk.getRawCompressed();
        const pubKeyHash = (0, crypto_js_1.hash160)((0, utils_js_1.getBytes)(rawPubBytes));
        const payload = (0, utils_js_1.concatBytes)(prefixBytes, pubKeyHash);
        const alphabet = options.alphabet ?? this.alphabet;
        return (0, utils_js_1.ensureString)((0, base58_js_1.checkEncode)(payload, alphabet));
    }
    /**
     * Decodes a Bitcoin P2PKH address into its public key hash.
     *
     * @param {string} address - The P2PKH address to decode.
     * @param {AddressOptionsInterface} options - Optional decoding options:
     *   - publicKeyAddressPrefix: expected prefix byte
     *   - alphabet: Base58 alphabet
     * @returns {string} The public key hash extracted from the address.
     * @throws {AddressError} If the address has invalid length or prefix.
     */
    static decode(address, options = {
        publicKeyAddressPrefix: this.publicKeyAddressPrefix,
        alphabet: this.alphabet
    }) {
        const prefixValue = options.publicKeyAddressPrefix ?? this.publicKeyAddressPrefix;
        const prefixBytes = (0, utils_js_1.getBytes)((0, utils_js_1.integerToBytes)(prefixValue));
        const alphabet = options.alphabet ?? this.alphabet;
        const decoded = (0, base58_js_1.checkDecode)(address, alphabet);
        const expectedLen = prefixBytes.length + 20;
        if (decoded.length !== expectedLen) {
            throw new exceptions_js_1.AddressError('Invalid length', { expected: expectedLen, got: decoded.length });
        }
        const gotPrefix = decoded.slice(0, prefixBytes.length);
        if (!(0, utils_js_1.equalBytes)(prefixBytes, gotPrefix)) {
            throw new exceptions_js_1.AddressError('Invalid prefix', { expected: (0, utils_js_1.bytesToHex)(prefixBytes), got: (0, utils_js_1.bytesToHex)(gotPrefix) });
        }
        const pubKeyHash = decoded.slice(prefixBytes.length);
        return (0, utils_js_1.bytesToString)(pubKeyHash);
    }
}
exports.P2PKHAddress = P2PKHAddress;
//# sourceMappingURL=p2pkh.js.map