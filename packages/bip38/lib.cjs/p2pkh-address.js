"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.P2PKHAddress = void 0;
const base58_js_1 = require("./libs/base58.js");
const crypto_js_1 = require("./crypto.js");
const cryptocurrencies_js_1 = require("./cryptocurrencies.js");
const exceptions_js_1 = require("./exceptions.js");
const index_js_1 = require("./secp256k1/index.js");
const utils_js_1 = require("./utils.js");
/** Pay-to-PubKey-Hash (P2PKH) addresses: Base58Check of the address prefix and the Hash160 of a public key. */
class P2PKHAddress {
    /**
     * Encodes a public key into a P2PKH address.
     *
     * @param publicKey - The public key, as bytes, a hex string or a `PublicKey`.
     * @param options - The address prefix, public key type and alphabet.
     * @returns The address.
     */
    static encode(publicKey, options = {}) {
        const key = publicKey instanceof index_js_1.PublicKey ? publicKey : index_js_1.PublicKey.fromBytes(publicKey);
        const addressPrefix = (0, utils_js_1.integerToBytes)(options.addressPrefix ?? cryptocurrencies_js_1.Bitcoin.NETWORKS.mainnet.addressPrefix);
        return (0, base58_js_1.checkEncode)((0, utils_js_1.concatBytes)(addressPrefix, (0, crypto_js_1.hash160)(key.raw(options.publicKeyType ?? 'compressed'))), options.alphabet ?? base58_js_1.BITCOIN_ALPHABET);
    }
    /**
     * Decodes a P2PKH address into the Hash160 of its public key.
     *
     * @param address - The address.
     * @param options - The address prefix and alphabet.
     * @returns The public key hash, as a hex string.
     * @throws {BIP38Error} If the checksum, prefix or length is wrong.
     */
    static decode(address, options = {}) {
        const addressPrefix = (0, utils_js_1.integerToBytes)(options.addressPrefix ?? cryptocurrencies_js_1.Bitcoin.NETWORKS.mainnet.addressPrefix);
        let decoded;
        try {
            decoded = (0, base58_js_1.checkDecode)(address, options.alphabet ?? base58_js_1.BITCOIN_ALPHABET);
        }
        catch {
            throw new exceptions_js_1.BIP38Error('Invalid P2PKH address checksum');
        }
        const prefix = decoded.slice(0, addressPrefix.length);
        if (!(0, utils_js_1.equalBytes)(prefix, addressPrefix)) {
            throw new exceptions_js_1.BIP38Error('Invalid P2PKH address prefix', { expected: (0, utils_js_1.bytesToString)(addressPrefix), got: (0, utils_js_1.bytesToString)(prefix) });
        }
        const publicKeyHash = decoded.slice(addressPrefix.length);
        if (publicKeyHash.length !== 20) {
            throw new exceptions_js_1.BIP38Error('Invalid P2PKH address length', { expected: 20, got: publicKeyHash.length });
        }
        return (0, utils_js_1.bytesToString)(publicKeyHash);
    }
}
exports.P2PKHAddress = P2PKHAddress;
//# sourceMappingURL=p2pkh-address.js.map