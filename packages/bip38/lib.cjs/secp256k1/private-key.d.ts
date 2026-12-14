import { PublicKey } from './public-key.js';
/** A secp256k1 private key. */
export declare class PrivateKey {
    protected readonly privateKey: Uint8Array;
    /**
     * @param privateKey - The 32 bytes of the key.
     */
    constructor(privateKey: Uint8Array);
    /**
     * Creates a private key from its 32 bytes.
     *
     * @param privateKey - The private key bytes, or a hex string.
     * @returns The private key.
     * @throws {Secp256k1Error} If the bytes are not a valid private key (0 < key < curve order).
     */
    static fromBytes(privateKey: Uint8Array | string): PrivateKey;
    /** The length of a private key, 32 bytes. */
    static keyLength(): number;
    /** The 32 bytes of the key. */
    underlyingObject(): Uint8Array;
    /** The 32 bytes of the key. */
    raw(): Uint8Array;
    /** The public key of this private key. */
    publicKey(): PublicKey;
}
//# sourceMappingURL=private-key.d.ts.map