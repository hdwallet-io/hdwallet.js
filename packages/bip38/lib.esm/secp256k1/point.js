// SPDX-License-Identifier: MIT
import { secp256k1 } from '@noble/curves/secp256k1';
import { Secp256k1Error } from '../exceptions.js';
import { getBytes } from '../utils.js';
/** A point on the secp256k1 curve. */
export class Point {
    point;
    /**
     * @param point - The `@noble/curves` point.
     */
    constructor(point) {
        this.point = point;
    }
    /**
     * Creates a point from its bytes: 33 compressed, 65 uncompressed, or 64 without the prefix.
     *
     * @param point - The point bytes, or a hex string.
     * @returns The point.
     * @throws {Secp256k1Error} If the bytes are not a point on the curve.
     */
    static fromBytes(point) {
        let bytes = getBytes(point);
        if (bytes.length === 64)
            bytes = new Uint8Array([0x04, ...bytes]);
        try {
            return new Point(secp256k1.Point.fromHex(bytes));
        }
        catch {
            throw new Secp256k1Error('Invalid point bytes', { expected: [33, 64, 65], got: bytes.length });
        }
    }
    /**
     * Creates a point from its coordinates.
     *
     * @param x - The x coordinate.
     * @param y - The y coordinate.
     * @returns The point.
     * @throws {Secp256k1Error} If the coordinates are not on the curve.
     */
    static fromCoordinates(x, y) {
        try {
            const point = secp256k1.Point.fromAffine({ x, y });
            point.assertValidity();
            return new Point(point);
        }
        catch {
            throw new Secp256k1Error('Invalid point coordinates');
        }
    }
    /** The `@noble/curves` point. */
    underlyingObject() {
        return this.point;
    }
    /** The x coordinate. */
    x() {
        return this.point.toAffine().x;
    }
    /** The y coordinate. */
    y() {
        return this.point.toAffine().y;
    }
    /** The 64 bytes of the coordinates, x then y. */
    raw() {
        return this.rawDecoded();
    }
    /** The 33-byte compressed encoding. */
    rawEncoded() {
        return this.point.toRawBytes(true);
    }
    /** The 64 bytes of the coordinates, x then y. */
    rawDecoded() {
        return this.point.toRawBytes(false).slice(1);
    }
    /**
     * Adds a point.
     *
     * @param point - The point to add.
     * @returns The sum.
     */
    add(point) {
        return new Point(this.point.add(point.underlyingObject()));
    }
    /**
     * Multiplies by a scalar.
     *
     * @param scalar - The scalar.
     * @returns The product.
     */
    multiply(scalar) {
        return new Point(this.point.multiply(scalar));
    }
}
//# sourceMappingURL=point.js.map