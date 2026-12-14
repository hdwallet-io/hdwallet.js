import { ICryptocurrency } from './cryptocurrencies.js';
import { WIFType } from './interfaces.js';
/**
 * Encodes a private key into its uncompressed and compressed Wallet Import Formats (WIF).
 *
 * @param privateKey - The 32-byte private key, or its hex string.
 * @param wifPrefix - The WIF prefix. (default: Bitcoin mainnet's `0x80`)
 * @returns The WIF and the compressed WIF.
 * @throws {Secp256k1Error} If the private key is not 32 bytes.
 */
export declare function encodeWIF(privateKey: Uint8Array | string, wifPrefix?: number): [string, string];
/**
 * Decodes a Wallet Import Format (WIF), checking its checksum and prefix.
 *
 * @param wif - The WIF.
 * @param wifPrefix - The WIF prefix. (default: Bitcoin mainnet's `0x80`)
 * @returns The 32-byte private key, the WIF type and the 4-byte checksum.
 * @throws {WIFError} If the checksum, prefix or length is wrong.
 */
export declare function decodeWIF(wif: string, wifPrefix?: number): [Uint8Array, WIFType, Uint8Array];
/**
 * Converts a private key into a Wallet Import Format (WIF).
 *
 * @param privateKey - The 32-byte private key, or its hex string.
 * @param wifType - `'wif'` or `'wif-compressed'`. (default: `'wif-compressed'`)
 * @param cryptocurrency - The cryptocurrency. (default: `Bitcoin`)
 * @param network - The network. (default: `'mainnet'`)
 * @returns The WIF.
 * @throws {WIFError} If the WIF type is wrong.
 */
export declare function privateKeyToWIF(privateKey: Uint8Array | string, wifType?: WIFType, cryptocurrency?: typeof ICryptocurrency, network?: string): string;
/**
 * Converts a Wallet Import Format (WIF) into its private key.
 *
 * @param wif - The WIF.
 * @param cryptocurrency - The cryptocurrency. (default: `Bitcoin`)
 * @param network - The network. (default: `'mainnet'`)
 * @returns The private key, as a hex string.
 */
export declare function wifToPrivateKey(wif: string, cryptocurrency?: typeof ICryptocurrency, network?: string): string;
/**
 * The type of a Wallet Import Format (WIF).
 *
 * @param wif - The WIF.
 * @param cryptocurrency - The cryptocurrency. (default: `Bitcoin`)
 * @param network - The network. (default: `'mainnet'`)
 * @returns `'wif'` or `'wif-compressed'`.
 */
export declare function getWIFType(wif: string, cryptocurrency?: typeof ICryptocurrency, network?: string): WIFType;
/**
 * The checksum of a Wallet Import Format (WIF).
 *
 * @param wif - The WIF.
 * @param cryptocurrency - The cryptocurrency. (default: `Bitcoin`)
 * @param network - The network. (default: `'mainnet'`)
 * @returns The 4-byte checksum, as a hex string.
 */
export declare function getWIFChecksum(wif: string, cryptocurrency?: typeof ICryptocurrency, network?: string): string;
//# sourceMappingURL=wif.d.ts.map