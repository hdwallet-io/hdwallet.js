"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.BitcoinCashAddress = void 0;
const cashaddr_js_1 = require("../libs/cashaddr.js");
const consts_js_1 = require("../consts.js");
const index_js_1 = require("../eccs/index.js");
const index_js_2 = require("../cryptocurrencies/index.js");
const utils_js_1 = require("../utils.js");
const crypto_js_1 = require("../crypto.js");
const address_js_1 = require("./address.js");
const exceptions_js_1 = require("../exceptions.js");
/**
 * Class representing a Bitcoin Cash CashAddr address.
 * Provides methods for encoding public keys to CashAddr addresses and decoding CashAddr addresses back to the public key hash.
 */
class BitcoinCashAddress extends address_js_1.Address {
    static hrp = index_js_2.BitcoinCash.NETWORKS.MAINNET.HRP;
    static publicKeyAddressPrefix = index_js_2.BitcoinCash.NETWORKS.MAINNET.STD_PUBLIC_KEY_ADDRESS_PREFIX;
    static scriptAddressPrefix = index_js_2.BitcoinCash.NETWORKS.MAINNET.STD_SCRIPT_ADDRESS_PREFIX;
    /**
     * Returns the display name of this address type.
     * @returns {string} Name of the address type ("BitcoinCash").
     */
    static getName() {
        return 'BitcoinCash';
    }
    /**
     * Encodes a public key into a Bitcoin Cash CashAddr address.
     *
     * @param {Uint8Array | string | PublicKey} publicKey - The public key to encode.
     * @param {AddressOptionsInterface} options - Optional encoding options:
     *   - hrp: human-readable part (prefix) of the address
     *   - publicKeyAddressPrefix: CashAddr version byte, 0x00 for P2PKH and 0x10 for token-aware P2PKH
     *   - publicKeyType: whether to use compressed or uncompressed public key
     * @returns {string} The CashAddr address.
     */
    static encode(publicKey, options = {
        hrp: this.hrp,
        publicKeyAddressPrefix: this.publicKeyAddressPrefix,
        publicKeyType: consts_js_1.PUBLIC_KEY_TYPES.COMPRESSED
    }) {
        const hrp = options.hrp ?? this.hrp;
        const publicKeyAddressPrefix = options.publicKeyAddressPrefix ?? this.publicKeyAddressPrefix;
        this.validatePublicKeyAddressPrefix(publicKeyAddressPrefix);
        const pk = (0, index_js_1.validateAndGetPublicKey)(publicKey, index_js_1.SLIP10Secp256k1PublicKey);
        const rawPubBytes = options.publicKeyType === consts_js_1.PUBLIC_KEY_TYPES.UNCOMPRESSED
            ? pk.getRawUncompressed() : pk.getRawCompressed();
        return (0, cashaddr_js_1.cashaddrEncode)(hrp, publicKeyAddressPrefix, (0, crypto_js_1.hash160)((0, utils_js_1.getBytes)(rawPubBytes)));
    }
    /**
     * Decodes a Bitcoin Cash CashAddr address into its public key hash.
     *
     * @param {string} address - The CashAddr address to decode, with or without its prefix.
     * @param {AddressOptionsInterface} options - Optional decoding options:
     *   - hrp: expected human-readable part (prefix)
     *   - publicKeyAddressPrefix: expected CashAddr version byte, 0x00 for P2PKH and 0x10 for token-aware P2PKH
     * @returns {string} The public key hash extracted from the address.
     * @throws {AddressError} If the version byte doesn't match the expected one.
     */
    static decode(address, options = {
        hrp: this.hrp,
        publicKeyAddressPrefix: this.publicKeyAddressPrefix
    }) {
        const hrp = options.hrp ?? this.hrp;
        const publicKeyAddressPrefix = options.publicKeyAddressPrefix ?? this.publicKeyAddressPrefix;
        this.validatePublicKeyAddressPrefix(publicKeyAddressPrefix);
        const [, version, addressHash] = (0, cashaddr_js_1.cashaddrDecode)(address, hrp);
        if (version !== publicKeyAddressPrefix) {
            throw new exceptions_js_1.AddressError('Invalid CashAddr version byte', {
                expected: `0x${publicKeyAddressPrefix.toString(16).padStart(2, '0')}`,
                got: `0x${version.toString(16).padStart(2, '0')}`
            });
        }
        return (0, utils_js_1.bytesToString)(addressHash);
    }
    /**
     * Checks that the prefix is a CashAddr P2PKH version byte for a 160-bit hash:
     * 0x00 for P2PKH, or 0x10 for token-aware P2PKH (CashTokens).
     *
     * @param {number} publicKeyAddressPrefix - The CashAddr version byte.
     * @throws {AddressError} If the version byte is not 0x00 or 0x10.
     */
    static validatePublicKeyAddressPrefix(publicKeyAddressPrefix) {
        if (![0x00, 0x10].includes(publicKeyAddressPrefix)) {
            throw new exceptions_js_1.AddressError('Invalid CashAddr P2PKH version byte', {
                expected: ['0x00', '0x10'], got: `0x${publicKeyAddressPrefix.toString(16).padStart(2, '0')}`
            });
        }
    }
}
exports.BitcoinCashAddress = BitcoinCashAddress;
//# sourceMappingURL=bitcoincash.js.map