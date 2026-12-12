"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.TheOpenNetworkAddress = void 0;
exports.cellHash = cellHash;
const index_js_1 = require("../cryptocurrencies/index.js");
const crypto_js_1 = require("../crypto.js");
const index_js_2 = require("../eccs/index.js");
const utils_js_1 = require("../utils.js");
const exceptions_js_1 = require("../exceptions.js");
const address_js_1 = require("./address.js");
// Representation hash and depth of the official wallet contract code cells,
// https://docs.ton.org/participate/wallets/contracts
const WALLET_CODES = {
    v4r2: [(0, utils_js_1.getBytes)('feb5ff6820e2ff0d9483e7e0d62c817d846789fb4ae580c878866d959dabd5c0'), 7],
    v5r1: [(0, utils_js_1.getBytes)('20834b7b72b112147e1b2fb457b84e74d1a30f04f737d4f62a668e9552d2b72f'), 6]
};
/**
 * Formats an unsigned integer as a fixed-width string of bits.
 * @param {number | bigint} value - The unsigned integer.
 * @param {number} width - The number of bits.
 * @returns {string} The bits as a string of "0" and "1".
 */
function toBits(value, width) {
    return BigInt(value).toString(2).padStart(width, '0');
}
/**
 * Computes the representation hash of an ordinary TON cell.
 * @param {string} bits - The cell data as a string of "0" and "1".
 * @param {[Uint8Array, number][]} refs - The [hash, depth] of each referenced cell.
 * @returns {Uint8Array} The cell hash.
 */
function cellHash(bits, refs = []) {
    const descriptors = new Uint8Array([refs.length, Math.floor(bits.length / 8) + Math.ceil(bits.length / 8)]);
    if (bits.length % 8) { // Pad incomplete bytes with a "1" bit followed by "0" bits
        bits += '1' + '0'.repeat(7 - (bits.length % 8));
    }
    const data = new Uint8Array(bits.length / 8);
    for (let i = 0; i < data.length; i++) {
        data[i] = parseInt(bits.slice(i * 8, i * 8 + 8), 2);
    }
    return (0, crypto_js_1.sha256)((0, utils_js_1.concatBytes)(descriptors, data, ...refs.map(([, depth]) => (0, utils_js_1.integerToBytes)(depth, 2)), ...refs.map(([hash]) => hash)));
}
/**
 * Class representing a The-Open-Network (TON) user-friendly wallet address.
 * Provides methods for encoding public keys to v4r2 or v5r1 wallet addresses and decoding them back to their account ID.
 */
class TheOpenNetworkAddress extends address_js_1.Address {
    static workchain = index_js_1.TheOpenNetwork.PARAMS.WORKCHAIN;
    static walletVersion = index_js_1.TheOpenNetwork.PARAMS.DEFAULT_WALLET_VERSION;
    /**
     * Returns the name of the cryptocurrency.
     * @returns {string} The name of the cryptocurrency ("The-Open-Network").
     */
    static getName() {
        return 'The-Open-Network';
    }
    /**
     * Computes the account ID of a wallet contract, the hash of its StateInit.
     *
     * @param {Uint8Array} publicKey - The 32-byte Ed25519 public key.
     * @param {string} walletVersion - The wallet contract version, "v4r2" or "v5r1".
     * @param {number} workchain - The workchain, 0 (basechain) or -1 (masterchain).
     * @param {string} networkType - The network, "mainnet" or "testnet".
     * @returns {Uint8Array} The 32-byte account ID.
     * @throws {AddressError} If the wallet version is invalid.
     */
    static getAccountID(publicKey, walletVersion, workchain, networkType) {
        if (!(walletVersion in WALLET_CODES)) {
            throw new exceptions_js_1.AddressError('Invalid wallet version', { expected: Object.keys(WALLET_CODES), got: walletVersion });
        }
        const publicKeyBits = toBits(BigInt('0x' + (0, utils_js_1.bytesToString)(publicKey)), 256);
        let dataBits;
        if (walletVersion === 'v4r2') {
            const walletID = (index_js_1.TheOpenNetwork.PARAMS.WALLET_ID + workchain) >>> 0;
            // seqno, wallet_id, public_key, empty plugins dictionary
            dataBits = toBits(0, 32) + toBits(walletID, 32) + publicKeyBits + '0';
        }
        else {
            const globalID = networkType === 'testnet' ?
                index_js_1.TheOpenNetwork.PARAMS.TESTNET_GLOBAL_ID : index_js_1.TheOpenNetwork.PARAMS.MAINNET_GLOBAL_ID;
            // Client context: 1 bit flag, workchain, wallet version 0 (v5r1) and subwallet number 0
            const context = ((1 << 31) | ((workchain & 0xff) << 23)) >>> 0;
            const walletID = (globalID ^ context) >>> 0;
            // is_signature_allowed, seqno, wallet_id, public_key, empty extensions dictionary
            dataBits = '1' + toBits(0, 32) + toBits(walletID, 32) + publicKeyBits + '0';
        }
        // StateInit: no split_depth, no special, code and data present, no library
        return cellHash('00110', [WALLET_CODES[walletVersion], [cellHash(dataBits), 0]]);
    }
    /**
     * Encodes a public key into a TON user-friendly wallet address.
     *
     * @param {Uint8Array | string | PublicKey} publicKey - The Ed25519 public key to encode.
     * @param {AddressOptionsInterface} options - Optional encoding options:
     *   - walletVersion: wallet contract version, "v4r2" (default) or "v5r1"
     *   - bounceable: bounceable ("EQ...") or non-bounceable ("UQ...", default) address
     *   - networkType: "mainnet" (default) or "testnet"
     *   - workchain: 0 for basechain (default) or -1 for masterchain
     * @returns {string} The base64url encoded TON address.
     * @throws {AddressError} If the wallet version or workchain is invalid.
     */
    static encode(publicKey, options = {}) {
        const pk = (0, index_js_2.validateAndGetPublicKey)(publicKey, index_js_2.SLIP10Ed25519PublicKey);
        const walletVersion = options.walletVersion || this.walletVersion;
        const bounceable = options.bounceable ?? index_js_1.TheOpenNetwork.PARAMS.DEFAULT_BOUNCEABLE;
        const networkType = options.networkType || 'mainnet';
        const workchain = options.workchain ?? this.workchain;
        if (![0, -1].includes(workchain)) {
            throw new exceptions_js_1.AddressError('Invalid workchain', { expected: [0, -1], got: workchain });
        }
        let tag = bounceable ? index_js_1.TheOpenNetwork.PARAMS.BOUNCEABLE_TAG : index_js_1.TheOpenNetwork.PARAMS.NON_BOUNCEABLE_TAG;
        if (networkType === 'testnet') {
            tag |= index_js_1.TheOpenNetwork.PARAMS.TESTNET_FLAG;
        }
        const payload = (0, utils_js_1.concatBytes)(new Uint8Array([tag, workchain & 0xff]), this.getAccountID(pk.getRawCompressed().slice(1), walletVersion, workchain, networkType));
        const data = (0, utils_js_1.concatBytes)(payload, (0, crypto_js_1.xmodemCrc)(payload));
        return btoa(String.fromCharCode(...data)).replace(/\+/g, '-').replace(/\//g, '_');
    }
    /**
     * Decodes a TON user-friendly address into its account ID.
     *
     * @param {string} address - The TON address to decode, base64url or base64 encoded.
     * @param {AddressOptionsInterface} options - Optional decoding options:
     *   - networkType: expected network, "mainnet" (default) or "testnet"
     * @returns {string} The account ID as a string.
     * @throws {AddressError} If the length, encoding, checksum, tag, network or workchain is invalid.
     */
    static decode(address, options = {}) {
        const networkType = options.networkType || 'mainnet';
        if (address.length !== 48) {
            throw new exceptions_js_1.AddressError('Invalid length', { expected: 48, got: address.length });
        }
        const base64 = address.replace(/-/g, '+').replace(/_/g, '/');
        if (!/^[A-Za-z0-9+/]{48}$/.test(base64)) {
            throw new exceptions_js_1.AddressError('Invalid base64 address');
        }
        const data = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
        const payload = data.slice(0, 34);
        const checksum = data.slice(34);
        if (!(0, utils_js_1.equalBytes)((0, crypto_js_1.xmodemCrc)(payload), checksum)) {
            throw new exceptions_js_1.AddressError('Invalid checksum');
        }
        const tag = payload[0];
        const isTestnet = Boolean(tag & index_js_1.TheOpenNetwork.PARAMS.TESTNET_FLAG);
        if (![index_js_1.TheOpenNetwork.PARAMS.BOUNCEABLE_TAG, index_js_1.TheOpenNetwork.PARAMS.NON_BOUNCEABLE_TAG].includes(tag & ~index_js_1.TheOpenNetwork.PARAMS.TESTNET_FLAG)) {
            throw new exceptions_js_1.AddressError('Invalid tag', { got: `0x${tag.toString(16)}` });
        }
        if (isTestnet !== (networkType === 'testnet')) {
            throw new exceptions_js_1.AddressError('Invalid network', { expected: networkType, got: isTestnet ? 'testnet' : 'mainnet' });
        }
        if (![0x00, 0xff].includes(payload[1])) {
            throw new exceptions_js_1.AddressError('Invalid workchain', { expected: [0, -1], got: payload[1] });
        }
        return (0, utils_js_1.bytesToString)(payload.slice(2));
    }
}
exports.TheOpenNetworkAddress = TheOpenNetworkAddress;
//# sourceMappingURL=the-open-network.js.map