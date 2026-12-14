import { secp256k1 } from '@noble/curves/secp256k1';
import { PublicKeyType } from '../interfaces.js';
import { Point } from './point.js';
type NoblePoint = InstanceType<typeof secp256k1.Point>;
/** A secp256k1 public key. */
export declare class PublicKey {
    protected readonly publicKey: NoblePoint;
    /**
     * @param publicKey - The `@noble/curves` point of the key.
     */
    constructor(publicKey: NoblePoint);
    /**
     * Creates a public key from its compressed (33) or uncompressed (65) bytes.
     *
     * @param publicKey - The public key bytes, or a hex string.
     * @returns The public key.
     * @throws {Secp256k1Error} If the bytes are not a valid public key.
     */
    static fromBytes(publicKey: Uint8Array | string): PublicKey;
    /**
     * Creates a public key from a point.
     *
     * @param point - The point.
     * @returns The public key.
     */
    static fromPoint(point: Point): PublicKey;
    /** The length of a compressed public key, 33 bytes. */
    static compressedLength(): number;
    /** The length of an uncompressed public key, 65 bytes. */
    static uncompressedLength(): number;
    /** The `@noble/curves` point of the key. */
    underlyingObject(): NoblePoint;
    /**
     * The key bytes.
     *
     * @param publicKeyType - `'compressed'` or `'uncompressed'`. (default: `'compressed'`)
     * @returns The 33 or 65 bytes.
     */
    raw(publicKeyType?: PublicKeyType): Uint8Array;
    /** The 33-byte compressed key. */
    rawCompressed(): Uint8Array;
    /** The 65-byte uncompressed key. */
    rawUncompressed(): Uint8Array;
    /** The point of the key. */
    point(): Point;
}
export {};
//# sourceMappingURL=public-key.d.ts.map