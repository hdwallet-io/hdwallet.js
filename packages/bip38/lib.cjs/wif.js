"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.encodeWIF = encodeWIF;
exports.decodeWIF = decodeWIF;
exports.privateKeyToWIF = privateKeyToWIF;
exports.wifToPrivateKey = wifToPrivateKey;
exports.getWIFType = getWIFType;
exports.getWIFChecksum = getWIFChecksum;
const base58_js_1 = require("./libs/base58.js");
const crypto_js_1 = require("./crypto.js");
const cryptocurrencies_js_1 = require("./cryptocurrencies.js");
const consts_js_1 = require("./consts.js");
const exceptions_js_1 = require("./exceptions.js");
const utils_js_1 = require("./utils.js");
/** The byte after the private key of a compressed WIF. */
const COMPRESSED_PRIVATE_KEY_PREFIX = 0x01;
/** The WIF prefix of a cryptocurrency's network. */
function wifPrefixOf(cryptocurrency, network) {
    const prefixes = cryptocurrency.NETWORKS?.[network];
    if (!prefixes) {
        throw new exceptions_js_1.NetworkError('Wrong network type', { expected: Object.keys(cryptocurrency.NETWORKS ?? {}), got: network });
    }
    return prefixes.wifPrefix;
}
/**
 * Encodes a private key into its uncompressed and compressed Wallet Import Formats (WIF).
 *
 * @param privateKey - The 32-byte private key, or its hex string.
 * @param wifPrefix - The WIF prefix. (default: Bitcoin mainnet's `0x80`)
 * @returns The WIF and the compressed WIF.
 * @throws {Secp256k1Error} If the private key is not 32 bytes.
 */
function encodeWIF(privateKey, wifPrefix = cryptocurrencies_js_1.Bitcoin.NETWORKS.mainnet.wifPrefix) {
    const key = (0, utils_js_1.getBytes)(privateKey);
    if (key.length !== 32) {
        throw new exceptions_js_1.Secp256k1Error('Invalid private key length', { expected: 32, got: key.length });
    }
    const prefix = (0, utils_js_1.integerToBytes)(wifPrefix);
    return [
        (0, base58_js_1.checkEncode)((0, utils_js_1.concatBytes)(prefix, key)),
        (0, base58_js_1.checkEncode)((0, utils_js_1.concatBytes)(prefix, key, (0, utils_js_1.integerToBytes)(COMPRESSED_PRIVATE_KEY_PREFIX)))
    ];
}
/**
 * Decodes a Wallet Import Format (WIF), checking its checksum and prefix.
 *
 * @param wif - The WIF.
 * @param wifPrefix - The WIF prefix. (default: Bitcoin mainnet's `0x80`)
 * @returns The 32-byte private key, the WIF type and the 4-byte checksum.
 * @throws {WIFError} If the checksum, prefix or length is wrong.
 */
function decodeWIF(wif, wifPrefix = cryptocurrencies_js_1.Bitcoin.NETWORKS.mainnet.wifPrefix) {
    let raw;
    try {
        raw = (0, base58_js_1.checkDecode)(wif);
    }
    catch {
        throw new exceptions_js_1.WIFError('Invalid Wallet Import Format (WIF)');
    }
    const prefix = (0, utils_js_1.integerToBytes)(wifPrefix);
    if (!(0, utils_js_1.equalBytes)(raw.slice(0, prefix.length), prefix)) {
        throw new exceptions_js_1.WIFError('Invalid Wallet Import Format (WIF) prefix', {
            expected: (0, utils_js_1.bytesToString)(prefix), got: (0, utils_js_1.bytesToString)(raw.slice(0, prefix.length))
        });
    }
    const privateKey = raw.slice(prefix.length);
    const checksum = (0, crypto_js_1.getChecksum)(raw);
    if (privateKey.length === 32)
        return [privateKey, 'wif', checksum];
    if (privateKey.length === 33 && privateKey[32] === COMPRESSED_PRIVATE_KEY_PREFIX) {
        return [privateKey.slice(0, 32), 'wif-compressed', checksum];
    }
    throw new exceptions_js_1.WIFError('Invalid Wallet Import Format (WIF) length', { expected: [32, 33], got: privateKey.length });
}
/**
 * Converts a private key into a Wallet Import Format (WIF).
 *
 * @param privateKey - The 32-byte private key, or its hex string.
 * @param wifType - `'wif'` or `'wif-compressed'`. (default: `'wif-compressed'`)
 * @param cryptocurrency - The cryptocurrency. (default: `Bitcoin`)
 * @param network - The network. (default: `'mainnet'`)
 * @returns The WIF.
 * @throws {WIFError} If the WIF type is wrong.
 */
function privateKeyToWIF(privateKey, wifType = 'wif-compressed', cryptocurrency = cryptocurrencies_js_1.Bitcoin, network = 'mainnet') {
    if (!consts_js_1.WIF_TYPES.includes(wifType)) {
        throw new exceptions_js_1.WIFError('Wrong WIF type', { expected: consts_js_1.WIF_TYPES, got: wifType });
    }
    const [wif, wifCompressed] = encodeWIF(privateKey, wifPrefixOf(cryptocurrency, network));
    return wifType === 'wif' ? wif : wifCompressed;
}
/**
 * Converts a Wallet Import Format (WIF) into its private key.
 *
 * @param wif - The WIF.
 * @param cryptocurrency - The cryptocurrency. (default: `Bitcoin`)
 * @param network - The network. (default: `'mainnet'`)
 * @returns The private key, as a hex string.
 */
function wifToPrivateKey(wif, cryptocurrency = cryptocurrencies_js_1.Bitcoin, network = 'mainnet') {
    return (0, utils_js_1.bytesToString)(decodeWIF(wif, wifPrefixOf(cryptocurrency, network))[0]);
}
/**
 * The type of a Wallet Import Format (WIF).
 *
 * @param wif - The WIF.
 * @param cryptocurrency - The cryptocurrency. (default: `Bitcoin`)
 * @param network - The network. (default: `'mainnet'`)
 * @returns `'wif'` or `'wif-compressed'`.
 */
function getWIFType(wif, cryptocurrency = cryptocurrencies_js_1.Bitcoin, network = 'mainnet') {
    return decodeWIF(wif, wifPrefixOf(cryptocurrency, network))[1];
}
/**
 * The checksum of a Wallet Import Format (WIF).
 *
 * @param wif - The WIF.
 * @param cryptocurrency - The cryptocurrency. (default: `Bitcoin`)
 * @param network - The network. (default: `'mainnet'`)
 * @returns The 4-byte checksum, as a hex string.
 */
function getWIFChecksum(wif, cryptocurrency = cryptocurrencies_js_1.Bitcoin, network = 'mainnet') {
    return (0, utils_js_1.bytesToString)(decodeWIF(wif, wifPrefixOf(cryptocurrency, network))[2]);
}
//# sourceMappingURL=wif.js.map