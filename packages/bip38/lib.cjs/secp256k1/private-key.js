"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrivateKey = void 0;
const secp256k1_1 = require("@noble/curves/secp256k1");
const exceptions_js_1 = require("../exceptions.js");
const utils_js_1 = require("../utils.js");
const public_key_js_1 = require("./public-key.js");
/** A secp256k1 private key. */
class PrivateKey {
    privateKey;
    /**
     * @param privateKey - The 32 bytes of the key.
     */
    constructor(privateKey) {
        this.privateKey = privateKey;
    }
    /**
     * Creates a private key from its 32 bytes.
     *
     * @param privateKey - The private key bytes, or a hex string.
     * @returns The private key.
     * @throws {Secp256k1Error} If the bytes are not a valid private key (0 < key < curve order).
     */
    static fromBytes(privateKey) {
        const bytes = (0, utils_js_1.getBytes)(privateKey);
        if (bytes.length !== PrivateKey.keyLength()) {
            throw new exceptions_js_1.Secp256k1Error('Invalid private key length', { expected: PrivateKey.keyLength(), got: bytes.length });
        }
        if (!secp256k1_1.secp256k1.utils.isValidPrivateKey(bytes)) {
            throw new exceptions_js_1.Secp256k1Error('Invalid private key');
        }
        return new PrivateKey(bytes.slice());
    }
    /** The length of a private key, 32 bytes. */
    static keyLength() {
        return 32;
    }
    /** The 32 bytes of the key. */
    underlyingObject() {
        return this.privateKey;
    }
    /** The 32 bytes of the key. */
    raw() {
        return this.privateKey.slice();
    }
    /** The public key of this private key. */
    publicKey() {
        return new public_key_js_1.PublicKey(secp256k1_1.secp256k1.Point.fromPrivateKey(this.privateKey));
    }
}
exports.PrivateKey = PrivateKey;
//# sourceMappingURL=private-key.js.map