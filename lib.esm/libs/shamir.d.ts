export declare const RADIX_BITS = 10;
export declare const RADIX: number;
export declare const ID_LENGTH_BITS = 15;
export declare const EXTENDABLE_FLAG_LENGTH_BITS = 1;
export declare const ITERATION_EXP_LENGTH_BITS = 4;
export declare const ID_EXP_LENGTH_WORDS: number;
export declare const MAX_SHARE_COUNT = 16;
export declare const CHECKSUM_LENGTH_WORDS = 3;
export declare const DIGEST_LENGTH_BYTES = 4;
export declare const CUSTOMIZATION_STRING_ORIG: NodeJS.NonSharedUint8Array;
export declare const CUSTOMIZATION_STRING_EXTENDABLE: NodeJS.NonSharedUint8Array;
export declare const GROUP_PREFIX_LENGTH_WORDS: number;
export declare const METADATA_LENGTH_WORDS: number;
export declare const MIN_STRENGTH_BITS = 128;
export declare const MIN_MNEMONIC_LENGTH_WORDS: number;
export declare const BASE_ITERATION_COUNT = 10000;
export declare const ROUND_COUNT = 4;
export declare const SECRET_INDEX = 255;
export declare const DIGEST_INDEX = 254;
export declare class ShamirMnemonicError extends Error {
    constructor(message: string);
}
export declare function setRandomBytes(source: ((length: number) => Uint8Array) | null): void;
export declare function bitsToBytes(n: number): number;
export declare function bitsToWords(n: number): number;
export declare function mnemonicFromIndices(indices: number[]): string;
export declare function mnemonicToIndices(mnemonic: string): number[];
export declare function encrypt(masterSecret: Uint8Array, passphrase: Uint8Array, iterationExponent: number, identifier: number, extendable: boolean): Uint8Array;
export declare function decrypt(encryptedMasterSecret: Uint8Array, passphrase: Uint8Array, iterationExponent: number, identifier: number, extendable: boolean): Uint8Array;
export declare class Share {
    readonly identifier: number;
    readonly extendable: boolean;
    readonly iterationExponent: number;
    readonly groupIndex: number;
    readonly groupThreshold: number;
    readonly groupCount: number;
    readonly index: number;
    readonly memberThreshold: number;
    readonly value: Uint8Array;
    constructor(identifier: number, extendable: boolean, iterationExponent: number, groupIndex: number, groupThreshold: number, groupCount: number, index: number, memberThreshold: number, value: Uint8Array);
    /** Values that uniquely identify a matching set of shares. */
    commonParameters(): string;
    /** Values that uniquely identify shares belonging to the same group. */
    groupParameters(): string;
    /** A key that is equal for equal shares (like Python's frozen dataclass equality). */
    key(): string;
    private encodeIdExp;
    private encodeShareParams;
    words(): string[];
    mnemonic(): string;
    static fromMnemonic(mnemonic: string): Share;
}
interface RawShare {
    x: number;
    data: Uint8Array;
}
declare class ShareGroup {
    shares: Map<string, Share>;
    get size(): number;
    values(): Share[];
    add(share: Share): void;
    toRawShares(): RawShare[];
    memberThreshold(): number;
}
export declare function decodeMnemonics(mnemonics: string[]): Map<number, ShareGroup>;
/**
 * Split a master secret into mnemonic shares, grouped by group.
 *
 * @param groupThreshold - The number of groups required to recover the master secret.
 * @param groups - A list of [memberThreshold, memberCount] pairs, one per group.
 * @param masterSecret - The master secret to split.
 * @param passphrase - The passphrase that encrypts the master secret (printable ASCII).
 * @param extendable - Whether the shares are an extendable backup.
 * @param iterationExponent - The encryption iteration exponent.
 */
export declare function generateMnemonics(groupThreshold: number, groups: [number, number][], masterSecret: Uint8Array, passphrase?: Uint8Array, extendable?: boolean, iterationExponent?: number): string[][];
/**
 * Combine mnemonic shares to recover the master secret.
 *
 * @param mnemonics - Exactly the threshold number of shares of the threshold number of groups.
 * @param passphrase - The passphrase used to encrypt the master secret.
 */
export declare function combineMnemonics(mnemonics: string[], passphrase?: Uint8Array): Uint8Array;
export {};
//# sourceMappingURL=shamir.d.ts.map