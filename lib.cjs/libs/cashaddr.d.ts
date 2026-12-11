export declare const HASH_SIZES: number[];
/**
 * Encodes a version byte and hash payload into a CashAddr address.
 * @param {string} prefix - The CashAddr prefix, e.g. "bitcoincash".
 * @param {number} version - The version byte.
 * @param {Uint8Array} payload - The hash payload.
 * @returns {string} The CashAddr address with its prefix.
 */
export declare function cashaddrEncode(prefix: string, version: number, payload: Uint8Array): string;
/**
 * Decodes a CashAddr address into its prefix, version byte and hash payload.
 *
 * The address may omit its prefix, in which case the expected prefix is required,
 * since the checksum covers it. Mixed case addresses are rejected.
 *
 * @param {string} address - The CashAddr address, with or without its prefix.
 * @param {string} [prefix] - The expected prefix.
 * @returns {[string, number, Uint8Array]} The prefix, version byte and hash payload.
 * @throws {Error} If the case, prefix, characters, checksum, version byte or hash size is invalid.
 */
export declare function cashaddrDecode(address: string, prefix?: string): [string, number, Uint8Array];
//# sourceMappingURL=cashaddr.d.ts.map