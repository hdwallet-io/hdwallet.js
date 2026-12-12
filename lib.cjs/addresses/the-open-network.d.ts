import { PublicKey } from '../eccs/index.js';
import { AddressOptionsInterface } from '../interfaces.js';
import { Address } from './address.js';
/**
 * Computes the representation hash of an ordinary TON cell.
 * @param {string} bits - The cell data as a string of "0" and "1".
 * @param {[Uint8Array, number][]} refs - The [hash, depth] of each referenced cell.
 * @returns {Uint8Array} The cell hash.
 */
export declare function cellHash(bits: string, refs?: [Uint8Array, number][]): Uint8Array;
/**
 * Class representing a The-Open-Network (TON) user-friendly wallet address.
 * Provides methods for encoding public keys to v4r2 or v5r1 wallet addresses and decoding them back to their account ID.
 */
export declare class TheOpenNetworkAddress extends Address {
    static workchain: number;
    static walletVersion: string;
    /**
     * Returns the name of the cryptocurrency.
     * @returns {string} The name of the cryptocurrency ("The-Open-Network").
     */
    static getName(): string;
    /**
     * Computes the account ID of a wallet contract, the hash of its StateInit.
     *
     * @param {Uint8Array} publicKey - The 32-byte Ed25519 public key.
     * @param {string} walletVersion - The wallet contract version, "v4r2" or "v5r1".
     * @param {number} workchain - The workchain, 0 (basechain) or -1 (masterchain).
     * @param {string} networkType - The network, "mainnet" or "testnet".
     * @returns {Uint8Array} The 32-byte account ID.
     * @throws {AddressError} If the wallet version is invalid.
     */
    static getAccountID(publicKey: Uint8Array, walletVersion: string, workchain: number, networkType: string): Uint8Array;
    /**
     * Encodes a public key into a TON user-friendly wallet address.
     *
     * @param {Uint8Array | string | PublicKey} publicKey - The Ed25519 public key to encode.
     * @param {AddressOptionsInterface} options - Optional encoding options:
     *   - walletVersion: wallet contract version, "v4r2" (default) or "v5r1"
     *   - bounceable: bounceable ("EQ...") or non-bounceable ("UQ...", default) address
     *   - networkType: "mainnet" (default) or "testnet"
     *   - workchain: 0 for basechain (default) or -1 for masterchain
     * @returns {string} The base64url encoded TON address.
     * @throws {AddressError} If the wallet version or workchain is invalid.
     */
    static encode(publicKey: Uint8Array | string | PublicKey, options?: AddressOptionsInterface): string;
    /**
     * Decodes a TON user-friendly address into its account ID.
     *
     * @param {string} address - The TON address to decode, base64url or base64 encoded.
     * @param {AddressOptionsInterface} options - Optional decoding options:
     *   - networkType: expected network, "mainnet" (default) or "testnet"
     * @returns {string} The account ID as a string.
     * @throws {AddressError} If the length, encoding, checksum, tag, network or workchain is invalid.
     */
    static decode(address: string, options?: AddressOptionsInterface): string;
}
//# sourceMappingURL=the-open-network.d.ts.map