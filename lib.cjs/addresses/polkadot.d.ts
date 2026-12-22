import { PublicKey } from '../eccs/index.js';
import { AddressOptionsInterface } from '../interfaces.js';
import { Address } from './address.js';
/**
 * SS58 address of an Ed25519 account (https://developers.polkadot.com/reference/parachains/accounts/).
 * The `publicKeyAddressPrefix` is the SS58 address format (network identifier), `0` for Polkadot,
 * `2` for Kusama and `42` for generic Substrate.
 */
export declare class PolkadotAddress extends Address {
    static publicKeyAddressPrefix: number;
    static checksumPrefix: string;
    static checksumLength: number;
    static getName(): string;
    /**
     * Compute the SS58 checksum of the address format and public key bytes.
     *
     * @param data - The address format bytes followed by the public key.
     * @returns The checksum.
     */
    static computeChecksum(data: Uint8Array): Uint8Array;
    /**
     * Encode an SS58 address format, as one byte up to 63 and as two bytes from 64 to 16383.
     *
     * @param prefix - The SS58 address format.
     * @returns The encoded address format.
     */
    static encodePrefix(prefix: number): Uint8Array;
    /**
     * Encode a public key into a Polkadot address.
     *
     * @param publicKey - The public key to encode.
     * @param options - `publicKeyAddressPrefix`: the SS58 address format (optional).
     * @returns The encoded Polkadot address.
     */
    static encode(publicKey: Uint8Array | string | PublicKey, options?: AddressOptionsInterface): string;
    /**
     * Decode a Polkadot address back into its public key.
     *
     * @param address - The Polkadot address to decode.
     * @param options - `publicKeyAddressPrefix`: the expected SS58 address format (optional).
     * @returns The decoded public key.
     */
    static decode(address: string, options?: AddressOptionsInterface): string;
}
//# sourceMappingURL=polkadot.d.ts.map