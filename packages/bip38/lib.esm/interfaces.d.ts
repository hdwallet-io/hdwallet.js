export type WIFType = 'wif' | 'wif-compressed';
export type PublicKeyType = 'uncompressed' | 'compressed';
/** The cost of the passphrase scrypt step; leave unset for the BIP38 values N=16384, r=8, p=8. */
export interface ScryptCostOptions {
    N?: number;
    r?: number;
    p?: number;
    /** Called with a value from 0 to 1 while the passphrase key is derived (async methods only). */
    onProgress?: (progress: number) => void;
}
export interface IntermediateCodeOptions extends ScryptCostOptions {
    /** Lot number, 100000 to 999999; needs a sequence too. */
    lot?: number;
    /** Sequence number, 0 to 4095; needs a lot too. */
    sequence?: number;
    /** 8-byte owner salt (4 bytes with lot and sequence), as hex or bytes; random by default. */
    ownerSalt?: string | Uint8Array;
}
export interface EncryptOptions extends ScryptCostOptions {
    /** Network of the WIF; defaults to the instance's network. */
    network?: string;
}
export interface CreateNewEncryptedWIFOptions {
    /** 24-byte seed, as hex or bytes; random by default. */
    seed?: string | Uint8Array;
    /** Network of the new key; defaults to the instance's network. */
    network?: string;
}
export interface CreateNewEncryptedWIFResult {
    encryptedWIF: string;
    confirmationCode: string;
    publicKey: string;
    seed: string;
    publicKeyType: PublicKeyType;
    address: string;
}
export interface ConfirmCodeOptions extends ScryptCostOptions {
    /** Network of the key; defaults to the instance's network. */
    network?: string;
    /** Return the full result instead of only the address. */
    detail?: boolean;
}
export interface ConfirmCodeResult {
    publicKey: string;
    publicKeyType: PublicKeyType;
    address: string;
    lot: number | null;
    sequence: number | null;
}
export interface DecryptOptions extends ScryptCostOptions {
    /** Network of the key; defaults to the instance's network. */
    network?: string;
    /** Return the full result instead of only the WIF. */
    detail?: boolean;
}
export interface DecryptResult {
    wif: string;
    privateKey: string;
    wifType: WIFType;
    publicKey: string;
    publicKeyType: PublicKeyType;
    /** The seed of an EC-multiplied key; null without EC multiply. */
    seed: string | null;
    address: string;
    lot: number | null;
    sequence: number | null;
}
//# sourceMappingURL=interfaces.d.ts.map