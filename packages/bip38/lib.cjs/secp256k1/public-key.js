"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.PublicKey = void 0;
const secp256k1_1 = require("@noble/curves/secp256k1");
const exceptions_js_1 = require("../exceptions.js");
const utils_js_1 = require("../utils.js");
const point_js_1 = require("./point.js");
/** A secp256k1 public key. */
class PublicKey {
    publicKey;
    /**
     * @param publicKey - The `@noble/curves` point of the key.
     */
    constructor(publicKey) {
        this.publicKey = publicKey;
    }
    /**
     * Creates a public key from its compressed (33) or uncompressed (65) bytes.
     *
     * @param publicKey - The public key bytes, or a hex string.
     * @returns The public key.
     * @throws {Secp256k1Error} If the bytes are not a valid public key.
     */
    static fromBytes(publicKey) {
        const bytes = (0, utils_js_1.getBytes)(publicKey);
        if (![PublicKey.compressedLength(), PublicKey.uncompressedLength()].includes(bytes.length)) {
            throw new exceptions_js_1.Secp256k1Error('Invalid public key length', {
                expected: [PublicKey.compressedLength(), PublicKey.uncompressedLength()], got: bytes.length
            });
        }
        try {
            return new PublicKey(secp256k1_1.secp256k1.Point.fromHex(bytes));
        }
        catch {
            throw new exceptions_js_1.Secp256k1Error('Invalid public key');
        }
    }
    /**
     * Creates a public key from a point.
     *
     * @param point - The point.
     * @returns The public key.
     */
    static fromPoint(point) {
        return new PublicKey(point.underlyingObject());
    }
    /** The length of a compressed public key, 33 bytes. */
    static compressedLength() {
        return 33;
    }
    /** The length of an uncompressed public key, 65 bytes. */
    static uncompressedLength() {
        return 65;
    }
    /** The `@noble/curves` point of the key. */
    underlyingObject() {
        return this.publicKey;
    }
    /**
     * The key bytes.
     *
     * @param publicKeyType - `'compressed'` or `'uncompressed'`. (default: `'compressed'`)
     * @returns The 33 or 65 bytes.
     */
    raw(publicKeyType = 'compressed') {
        return publicKeyType === 'uncompressed' ? this.rawUncompressed() : this.rawCompressed();
    }
    /** The 33-byte compressed key. */
    rawCompressed() {
        return this.publicKey.toRawBytes(true);
    }
    /** The 65-byte uncompressed key. */
    rawUncompressed() {
        return this.publicKey.toRawBytes(false);
    }
    /** The point of the key. */
    point() {
        return new point_js_1.Point(this.publicKey);
    }
}
exports.PublicKey = PublicKey;
//# sourceMappingURL=public-key.js.map