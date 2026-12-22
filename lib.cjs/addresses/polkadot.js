"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.PolkadotAddress = void 0;
const index_js_1 = require("../cryptocurrencies/index.js");
const base58_js_1 = require("../libs/base58.js");
const index_js_2 = require("../eccs/index.js");
const crypto_js_1 = require("../crypto.js");
const utils_js_1 = require("../utils.js");
const exceptions_js_1 = require("../exceptions.js");
const address_js_1 = require("./address.js");
/**
 * SS58 address of an Ed25519 account (https://developers.polkadot.com/reference/parachains/accounts/).
 * The `publicKeyAddressPrefix` is the SS58 address format (network identifier), `0` for Polkadot,
 * `2` for Kusama and `42` for generic Substrate.
 */
class PolkadotAddress extends address_js_1.Address {
    static publicKeyAddressPrefix = index_js_1.Polkadot.NETWORKS.MAINNET.PUBLIC_KEY_ADDRESS_PREFIX;
    static checksumPrefix = index_js_1.Polkadot.PARAMS.CHECKSUM_PREFIX;
    static checksumLength = index_js_1.Polkadot.PARAMS.CHECKSUM_LENGTH;
    static getName() {
        return 'Polkadot';
    }
    /**
     * Compute the SS58 checksum of the address format and public key bytes.
     *
     * @param data - The address format bytes followed by the public key.
     * @returns The checksum.
     */
    static computeChecksum(data) {
        return (0, crypto_js_1.blake2b)((0, utils_js_1.concatBytes)((0, utils_js_1.toBuffer)(this.checksumPrefix, 'utf8'), data), 64).slice(0, this.checksumLength);
    }
    /**
     * Encode an SS58 address format, as one byte up to 63 and as two bytes from 64 to 16383.
     *
     * @param prefix - The SS58 address format.
     * @returns The encoded address format.
     */
    static encodePrefix(prefix) {
        if (!Number.isInteger(prefix) || prefix < 0 || prefix > 16383 || prefix === 46 || prefix === 47) {
            // 46 and 47 are reserved
            throw new exceptions_js_1.AddressError(`Invalid SS58 address format (expected: 0-16383 except 46 and 47, got: ${prefix})`);
        }
        if (prefix < 64) {
            return new Uint8Array([prefix]);
        }
        return new Uint8Array([
            ((prefix & 0xfc) >> 2) | 0x40, (prefix >> 8) | ((prefix & 0x03) << 6)
        ]);
    }
    /**
     * Encode a public key into a Polkadot address.
     *
     * @param publicKey - The public key to encode.
     * @param options - `publicKeyAddressPrefix`: the SS58 address format (optional).
     * @returns The encoded Polkadot address.
     */
    static encode(publicKey, options = {}) {
        const pk = (0, index_js_2.validateAndGetPublicKey)(publicKey, index_js_2.SLIP10Ed25519PublicKey);
        const data = (0, utils_js_1.concatBytes)(this.encodePrefix(options.publicKeyAddressPrefix ?? this.publicKeyAddressPrefix), pk.getRawCompressed().slice(1));
        return (0, base58_js_1.encode)((0, utils_js_1.concatBytes)(data, this.computeChecksum(data)));
    }
    /**
     * Decode a Polkadot address back into its public key.
     *
     * @param address - The Polkadot address to decode.
     * @param options - `publicKeyAddressPrefix`: the expected SS58 address format (optional).
     * @returns The decoded public key.
     */
    static decode(address, options = {}) {
        const prefix = this.encodePrefix(options.publicKeyAddressPrefix ?? this.publicKeyAddressPrefix);
        let addressDecode;
        try {
            addressDecode = (0, base58_js_1.decode)(address);
        }
        catch {
            throw new exceptions_js_1.AddressError('Invalid Base58 address');
        }
        const expectedLength = prefix.length + index_js_2.SLIP10Ed25519PublicKey.getCompressedLength() - 1 + this.checksumLength;
        if (addressDecode.length !== expectedLength) {
            throw new exceptions_js_1.AddressError(`Invalid length (expected: ${expectedLength}, got: ${addressDecode.length})`);
        }
        const data = addressDecode.slice(0, -this.checksumLength);
        const checksum = addressDecode.slice(-this.checksumLength);
        const checksumGot = this.computeChecksum(data);
        if (!(0, utils_js_1.equalBytes)(checksum, checksumGot)) {
            throw new exceptions_js_1.AddressError(`Invalid checksum (expected: ${(0, utils_js_1.bytesToString)(checksumGot)}, got: ${(0, utils_js_1.bytesToString)(checksum)})`);
        }
        const prefixGot = data.slice(0, prefix.length);
        if (!(0, utils_js_1.equalBytes)(prefix, prefixGot)) {
            throw new exceptions_js_1.AddressError(`Invalid prefix (expected: ${(0, utils_js_1.bytesToString)(prefix)}, got: ${(0, utils_js_1.bytesToString)(prefixGot)})`);
        }
        const publicKey = data.slice(prefix.length);
        if (!index_js_2.SLIP10Ed25519PublicKey.isValidBytes(publicKey)) {
            throw new exceptions_js_1.AddressError(`Invalid SLIP10-Ed25519 public key ${(0, utils_js_1.bytesToString)(publicKey)}`);
        }
        return (0, utils_js_1.bytesToString)(publicKey);
    }
}
exports.PolkadotAddress = PolkadotAddress;
//# sourceMappingURL=polkadot.js.map