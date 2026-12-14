import { PublicKeyType } from './interfaces.js';
import { PublicKey } from './secp256k1/index.js';
export interface P2PKHAddressEncodeOptions {
    /** The address prefix. (default: Bitcoin mainnet's `0x00`) */
    addressPrefix?: number;
    /** `'compressed'` or `'uncompressed'`. (default: `'compressed'`) */
    publicKeyType?: PublicKeyType;
    /** The Base58 alphabet. (default: Bitcoin's) */
    alphabet?: string;
}
export interface P2PKHAddressDecodeOptions {
    /** The address prefix. (default: Bitcoin mainnet's `0x00`) */
    addressPrefix?: number;
    /** The Base58 alphabet. (default: Bitcoin's) */
    alphabet?: string;
}
/** Pay-to-PubKey-Hash (P2PKH) addresses: Base58Check of the address prefix and the Hash160 of a public key. */
export declare class P2PKHAddress {
    /**
     * Encodes a public key into a P2PKH address.
     *
     * @param publicKey - The public key, as bytes, a hex string or a `PublicKey`.
     * @param options - The address prefix, public key type and alphabet.
     * @returns The address.
     */
    static encode(publicKey: Uint8Array | string | PublicKey, options?: P2PKHAddressEncodeOptions): string;
    /**
     * Decodes a P2PKH address into the Hash160 of its public key.
     *
     * @param address - The address.
     * @param options - The address prefix and alphabet.
     * @returns The public key hash, as a hex string.
     * @throws {BIP38Error} If the checksum, prefix or length is wrong.
     */
    static decode(address: string, options?: P2PKHAddressDecodeOptions): string;
}
//# sourceMappingURL=p2pkh-address.d.ts.map