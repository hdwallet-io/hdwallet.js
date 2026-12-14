import { secp256k1 } from '@noble/curves/secp256k1';
type NoblePoint = InstanceType<typeof secp256k1.Point>;
/** A point on the secp256k1 curve. */
export declare class Point {
    protected readonly point: NoblePoint;
    /**
     * @param point - The `@noble/curves` point.
     */
    constructor(point: NoblePoint);
    /**
     * Creates a point from its bytes: 33 compressed, 65 uncompressed, or 64 without the prefix.
     *
     * @param point - The point bytes, or a hex string.
     * @returns The point.
     * @throws {Secp256k1Error} If the bytes are not a point on the curve.
     */
    static fromBytes(point: Uint8Array | string): Point;
    /**
     * Creates a point from its coordinates.
     *
     * @param x - The x coordinate.
     * @param y - The y coordinate.
     * @returns The point.
     * @throws {Secp256k1Error} If the coordinates are not on the curve.
     */
    static fromCoordinates(x: bigint, y: bigint): Point;
    /** The `@noble/curves` point. */
    underlyingObject(): NoblePoint;
    /** The x coordinate. */
    x(): bigint;
    /** The y coordinate. */
    y(): bigint;
    /** The 64 bytes of the coordinates, x then y. */
    raw(): Uint8Array;
    /** The 33-byte compressed encoding. */
    rawEncoded(): Uint8Array;
    /** The 64 bytes of the coordinates, x then y. */
    rawDecoded(): Uint8Array;
    /**
     * Adds a point.
     *
     * @param point - The point to add.
     * @returns The sum.
     */
    add(point: Point): Point;
    /**
     * Multiplies by a scalar.
     *
     * @param scalar - The scalar.
     * @returns The product.
     */
    multiply(scalar: bigint): Point;
}
export {};
//# sourceMappingURL=point.d.ts.map