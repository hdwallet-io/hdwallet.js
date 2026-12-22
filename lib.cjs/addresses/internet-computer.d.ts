import { PublicKey } from '../eccs/index.js';
import { AddressOptionsInterface } from '../interfaces.js';
import { Address } from './address.js';
/**
 * Internet Computer address of a secp256k1 public key (https://internetcomputer.org/docs/references/ledger),
 * as an account identifier (`account-id`, 64 hex characters, the default) or as a principal
 * (`principal`, dash-separated base32 text).
 */
export declare class InternetComputerAddress extends Address {
    static derPublicKeyPrefix: Uint8Array;
    static selfAuthenticatingTag: number;
    static accountIdDomainSeparator: Uint8Array;
    static getName(): string;
    /**
     * Get the address type from the options, `account-id` when none is given.
     *
     * @param options - Options with the optional `addressType`.
     * @returns The address type.
     */
    static getAddressType(options?: AddressOptionsInterface): string;
    /**
     * Get the self-authenticating principal of a public key: the SHA-224 hash of the DER-encoded
     * public key, followed by the tag `0x02`.
     *
     * @param publicKey - The public key.
     * @returns The 29-byte principal.
     */
    static getPrincipal(publicKey: Uint8Array | string | PublicKey): Uint8Array;
    /**
     * Get the account identifier of a principal and subaccount: the CRC-32 (big-endian) of the
     * SHA-224 hash, followed by the hash.
     *
     * @param principal - The principal.
     * @param subaccount - The 32-byte subaccount, zeros for the default account.
     * @returns The 32-byte account identifier.
     */
    static getAccountId(principal: Uint8Array, subaccount?: Uint8Array): Uint8Array;
    /**
     * Encode a public key into an Internet Computer address.
     *
     * @param publicKey - The public key to encode.
     * @param options - `addressType`: `account-id` (default) or `principal` (optional).
     * @returns The encoded Internet Computer address.
     */
    static encode(publicKey: Uint8Array | string | PublicKey, options?: AddressOptionsInterface): string;
    /**
     * Decode and check an Internet Computer address. An account identifier decodes into its SHA-224
     * hash, and a principal into the SHA-224 hash of the DER-encoded public key; neither can be turned
     * back into the public key.
     *
     * @param address - The Internet Computer address to decode.
     * @param options - `addressType`: `account-id` (default) or `principal` (optional).
     * @returns The decoded hash.
     */
    static decode(address: string, options?: AddressOptionsInterface): string;
}
//# sourceMappingURL=internet-computer.d.ts.map