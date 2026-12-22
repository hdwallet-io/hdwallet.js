"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.InternetComputerAddress = void 0;
const index_js_1 = require("../cryptocurrencies/index.js");
const base32_js_1 = require("../libs/base32.js");
const index_js_2 = require("../eccs/index.js");
const crypto_js_1 = require("../crypto.js");
const utils_js_1 = require("../utils.js");
const exceptions_js_1 = require("../exceptions.js");
const address_js_1 = require("./address.js");
function groupsOfFive(text) {
    return (text.match(/.{1,5}/g) ?? []).join('-');
}
/**
 * Internet Computer address of a secp256k1 public key (https://internetcomputer.org/docs/references/ledger),
 * as an account identifier (`account-id`, 64 hex characters, the default) or as a principal
 * (`principal`, dash-separated base32 text).
 */
class InternetComputerAddress extends address_js_1.Address {
    static derPublicKeyPrefix = (0, utils_js_1.getBytes)(index_js_1.InternetComputer.PARAMS.DER_PUBLIC_KEY_PREFIX);
    static selfAuthenticatingTag = index_js_1.InternetComputer.PARAMS.SELF_AUTHENTICATING_TAG;
    static accountIdDomainSeparator = (0, utils_js_1.toBuffer)(index_js_1.InternetComputer.PARAMS.ACCOUNT_ID_DOMAIN_SEPARATOR, 'utf8');
    static getName() {
        return 'Internet-Computer';
    }
    /**
     * Get the address type from the options, `account-id` when none is given.
     *
     * @param options - Options with the optional `addressType`.
     * @returns The address type.
     */
    static getAddressType(options = {}) {
        const addressType = options.addressType ?? index_js_1.InternetComputer.DEFAULT_ADDRESS_TYPE;
        if (!index_js_1.InternetComputer.ADDRESS_TYPES.getAddressTypes().includes(addressType)) {
            throw new exceptions_js_1.AddressError(`Invalid ${this.getName()} address type`, {
                expected: index_js_1.InternetComputer.ADDRESS_TYPES.getAddressTypes(), got: addressType
            });
        }
        return addressType;
    }
    /**
     * Get the self-authenticating principal of a public key: the SHA-224 hash of the DER-encoded
     * public key, followed by the tag `0x02`.
     *
     * @param publicKey - The public key.
     * @returns The 29-byte principal.
     */
    static getPrincipal(publicKey) {
        const pk = (0, index_js_2.validateAndGetPublicKey)(publicKey, index_js_2.SLIP10Secp256k1PublicKey);
        return (0, utils_js_1.concatBytes)((0, crypto_js_1.sha224)((0, utils_js_1.concatBytes)(this.derPublicKeyPrefix, pk.getRawUncompressed())), new Uint8Array([this.selfAuthenticatingTag]));
    }
    /**
     * Get the account identifier of a principal and subaccount: the CRC-32 (big-endian) of the
     * SHA-224 hash, followed by the hash.
     *
     * @param principal - The principal.
     * @param subaccount - The 32-byte subaccount, zeros for the default account.
     * @returns The 32-byte account identifier.
     */
    static getAccountId(principal, subaccount = new Uint8Array(32)) {
        const hash = (0, crypto_js_1.sha224)((0, utils_js_1.concatBytes)(this.accountIdDomainSeparator, principal, subaccount));
        return (0, utils_js_1.concatBytes)((0, crypto_js_1.crc32)(hash), hash);
    }
    /**
     * Encode a public key into an Internet Computer address.
     *
     * @param publicKey - The public key to encode.
     * @param options - `addressType`: `account-id` (default) or `principal` (optional).
     * @returns The encoded Internet Computer address.
     */
    static encode(publicKey, options = {}) {
        const principal = this.getPrincipal(publicKey);
        if (this.getAddressType(options) === index_js_1.InternetComputer.ADDRESS_TYPES.ACCOUNT_ID) {
            return (0, utils_js_1.bytesToString)(this.getAccountId(principal));
        }
        return groupsOfFive((0, base32_js_1.encodeNoPadding)((0, utils_js_1.bytesToString)((0, utils_js_1.concatBytes)((0, crypto_js_1.crc32)(principal), principal))).toLowerCase());
    }
    /**
     * Decode and check an Internet Computer address. An account identifier decodes into its SHA-224
     * hash, and a principal into the SHA-224 hash of the DER-encoded public key; neither can be turned
     * back into the public key.
     *
     * @param address - The Internet Computer address to decode.
     * @param options - `addressType`: `account-id` (default) or `principal` (optional).
     * @returns The decoded hash.
     */
    static decode(address, options = {}) {
        if (this.getAddressType(options) === index_js_1.InternetComputer.ADDRESS_TYPES.ACCOUNT_ID) {
            if (address.length !== 64) {
                throw new exceptions_js_1.AddressError(`Invalid length (expected: 64, got: ${address.length})`);
            }
            if (!/^[0-9a-fA-F]+$/.test(address)) {
                throw new exceptions_js_1.AddressError(`Invalid ${this.getName()} account identifier, not a hex string`);
            }
            const addressDecode = (0, utils_js_1.getBytes)(address);
            const checksum = addressDecode.slice(0, 4);
            const checksumGot = (0, crypto_js_1.crc32)(addressDecode.slice(4));
            if (!(0, utils_js_1.equalBytes)(checksum, checksumGot)) {
                throw new exceptions_js_1.AddressError(`Invalid checksum (expected: ${(0, utils_js_1.bytesToString)(checksumGot)}, got: ${(0, utils_js_1.bytesToString)(checksum)})`);
            }
            return (0, utils_js_1.bytesToString)(addressDecode.slice(4));
        }
        const text = address.replace(/-/g, '');
        if (address !== groupsOfFive(text) || !/^[a-z2-7]*$/.test(text)) {
            throw new exceptions_js_1.AddressError(`Invalid ${this.getName()} principal, not lowercase groups of five characters`);
        }
        let addressDecode;
        try {
            addressDecode = (0, utils_js_1.getBytes)((0, base32_js_1.decode)(text.toUpperCase()));
        }
        catch {
            throw new exceptions_js_1.AddressError(`Invalid ${this.getName()} principal, not lowercase base32`);
        }
        if (addressDecode.length !== 33) {
            throw new exceptions_js_1.AddressError(`Invalid length (expected: 33, got: ${addressDecode.length})`);
        }
        const checksum = addressDecode.slice(0, 4);
        const principal = addressDecode.slice(4);
        const checksumGot = (0, crypto_js_1.crc32)(principal);
        if (!(0, utils_js_1.equalBytes)(checksum, checksumGot)) {
            throw new exceptions_js_1.AddressError(`Invalid checksum (expected: ${(0, utils_js_1.bytesToString)(checksumGot)}, got: ${(0, utils_js_1.bytesToString)(checksum)})`);
        }
        if (principal[principal.length - 1] !== this.selfAuthenticatingTag) {
            throw new exceptions_js_1.AddressError(`Invalid principal tag (expected: 0x0${this.selfAuthenticatingTag}, got: 0x${principal[principal.length - 1].toString(16).padStart(2, '0')})`);
        }
        return (0, utils_js_1.bytesToString)(principal.slice(0, -1));
    }
}
exports.InternetComputerAddress = InternetComputerAddress;
//# sourceMappingURL=internet-computer.js.map