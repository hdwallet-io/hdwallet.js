/** The Base58 alphabet of Bitcoin, used unless a cryptocurrency has its own (Ripple). */
export declare const BITCOIN_ALPHABET: string;
/**
 * Encodes bytes in Base58; each leading zero byte becomes the alphabet's first character.
 *
 * @param data - The bytes, or a hex string.
 * @param alphabet - The Base58 alphabet. (default: Bitcoin's)
 * @returns The Base58 string.
 */
export declare function encode(data: Uint8Array | string, alphabet?: string): string;
/**
 * Decodes a Base58 string into bytes.
 *
 * @param data - The Base58 string.
 * @param alphabet - The Base58 alphabet. (default: Bitcoin's)
 * @returns The bytes.
 * @throws {Error} If the string has a character outside the alphabet.
 */
export declare function decode(data: string, alphabet?: string): Uint8Array;
/**
 * Encodes bytes in Base58 with a 4-byte checksum (Base58Check).
 *
 * @param raw - The bytes, or a hex string.
 * @param alphabet - The Base58 alphabet. (default: Bitcoin's)
 * @returns The Base58Check string.
 */
export declare function checkEncode(raw: Uint8Array | string, alphabet?: string): string;
/**
 * Decodes a Base58Check string, checking its 4-byte checksum.
 *
 * @param data - The Base58Check string.
 * @param alphabet - The Base58 alphabet. (default: Bitcoin's)
 * @returns The bytes, without the checksum.
 * @throws {Error} If the checksum does not match.
 */
export declare function checkDecode(data: string, alphabet?: string): Uint8Array;
//# sourceMappingURL=base58.d.ts.map