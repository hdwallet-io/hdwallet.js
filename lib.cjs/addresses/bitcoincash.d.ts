import { PublicKey } from '../eccs/index.js';
import { Address } from './address.js';
import { AddressOptionsInterface } from '../interfaces.js';
/**
 * Class representing a Bitcoin Cash CashAddr address.
 * Provides methods for encoding public keys to CashAddr addresses and decoding CashAddr addresses back to the public key hash.
 */
export declare class BitcoinCashAddress extends Address {
    static hrp: string;
    static publicKeyAddressPrefix: number;
    static scriptAddressPrefix: number;
    /**
     * Returns the display name of this address type.
     * @returns {string} Name of the address type ("BitcoinCash").
     */
    static getName(): string;
    /**
     * Encodes a public key into a Bitcoin Cash CashAddr address.
     *
     * @param {Uint8Array | string | PublicKey} publicKey - The public key to encode.
     * @param {AddressOptionsInterface} options - Optional encoding options:
     *   - hrp: human-readable part (prefix) of the address
     *   - publicKeyAddressPrefix: CashAddr version byte, 0x00 for P2PKH and 0x10 for token-aware P2PKH
     *   - publicKeyType: whether to use compressed or uncompressed public key
     * @returns {string} The CashAddr address.
     */
    static encode(publicKey: Uint8Array | string | PublicKey, options?: AddressOptionsInterface): string;
    /**
     * Decodes a Bitcoin Cash CashAddr address into its public key hash.
     *
     * @param {string} address - The CashAddr address to decode, with or without its prefix.
     * @param {AddressOptionsInterface} options - Optional decoding options:
     *   - hrp: expected human-readable part (prefix)
     *   - publicKeyAddressPrefix: expected CashAddr version byte, 0x00 for P2PKH and 0x10 for token-aware P2PKH
     * @returns {string} The public key hash extracted from the address.
     * @throws {AddressError} If the version byte doesn't match the expected one.
     */
    static decode(address: string, options?: AddressOptionsInterface): string;
    /**
     * Checks that the prefix is a CashAddr P2PKH version byte for a 160-bit hash:
     * 0x00 for P2PKH, or 0x10 for token-aware P2PKH (CashTokens).
     *
     * @param {number} publicKeyAddressPrefix - The CashAddr version byte.
     * @throws {AddressError} If the version byte is not 0x00 or 0x10.
     */
    static validatePublicKeyAddressPrefix(publicKeyAddressPrefix: number): void;
}
//# sourceMappingURL=bitcoincash.d.ts.map