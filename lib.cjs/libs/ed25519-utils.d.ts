export declare function intDecode(le: Uint8Array): bigint;
export declare function intEncode(x: bigint): Uint8Array;
export declare function pointAdd(p1: Uint8Array, p2: Uint8Array): Uint8Array;
export declare function pointScalarMul(k: Uint8Array | number | bigint, point: Uint8Array): Uint8Array;
export declare function pointScalarMulBase(k: Uint8Array | number | bigint): Uint8Array;
export declare function scalarReduce(s: Uint8Array | number | bigint): Uint8Array;
/**
 * Checks that encoded point bytes are a valid Ed25519 public key: canonical, on the curve,
 * in the prime-order subgroup and not of small order (libsodium crypto_core_ed25519_is_valid_point).
 * @param point - 32-byte encoded point.
 * @returns True if the point is valid.
 */
export declare function pointIsValid(point: Uint8Array): boolean;
//# sourceMappingURL=ed25519-utils.d.ts.map