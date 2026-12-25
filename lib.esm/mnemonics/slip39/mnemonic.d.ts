import { Mnemonic } from '../mnemonic.js';
import { BIP39Mnemonic } from '../bip39/mnemonic.js';
import { Entropy } from '../../entropies/index.js';
import { MnemonicOptionsInterface, SLIP39MnemonicLanguagesInterface, SLIP39MnemonicWordsInterface } from '../../interfaces.js';
export declare const SLIP39_MNEMONIC_WORDS: SLIP39MnemonicWordsInterface;
export declare const SLIP39_MNEMONIC_LANGUAGES: SLIP39MnemonicLanguagesInterface;
/** SLIP39 groups: `[threshold, count]` pairs, `"threshold/count"` strings, or `"2/3,3/5"`. */
export type SLIP39GroupsType = string | (string | [number, number])[];
/**
 * Implements SLIP39 (Shamir's Secret-Sharing for Mnemonic Codes): a master secret is split
 * into shares, optionally in groups, and any threshold of them recovers it. The share maths
 * is a port of Trezor's reference implementation, `shamir-mnemonic`, like python-hdwallet.
 *
 * A SLIP39 mnemonic holds one or more shares, one share per line. Enough shares must be
 * given to recover the master secret, which is then used directly as the BIP32 seed, as
 * Trezor and other SLIP39 wallets do.
 *
 * To back up an existing BIP39 mnemonic as SLIP39 shares instead, use `fromBIP39` and
 * recover the same BIP39 words with `toBIP39`.
 *
 * Supported words per share: 20, 23, 27, 30, 33 or 59; supported language: english.
 */
export declare class SLIP39Mnemonic extends Mnemonic {
    protected shares: string[];
    static wordsList: number[];
    static wordsToEntropyStrength: Record<number, number>;
    static languages: string[];
    static wordLists: Record<string, string[]>;
    /**
     * Initialize a SLIP39 mnemonic from its shares.
     *
     * @param mnemonic - The shares, one per line (or separated by commas or semicolons), or a list of shares.
     * @param options - `passphrase` used to recover the master secret.
     */
    constructor(mnemonic: string | string[], options?: MnemonicOptionsInterface);
    /**
     * Get the name of the mnemonic class.
     * @returns {string} `'SLIP39'`.
     */
    static getName(): string;
    /**
     * Get the shares, one share per line.
     * @returns {string} The shares.
     */
    getMnemonic(): string;
    /**
     * Get the shares as a list.
     * @returns {string[]} The shares.
     */
    getShares(): string[];
    /**
     * Generates a random master secret and splits it into SLIP39 shares with the given
     * number of words each (a single 1-of-1 share by default).
     *
     * @param words - Words per share: 20, 23, 27, 30, 33 or 59.
     * @param language - The language, `'english'`.
     * @param options - `groupThreshold`, `groups`, `passphrase`, `extendable`, `iterationExponent` (see `encode`).
     * @returns {string} The shares, one per line.
     */
    static fromWords(words: number, language?: string, options?: MnemonicOptionsInterface): string;
    /**
     * Splits the entropy (master secret) into SLIP39 shares.
     *
     * @param entropy - The master secret as hex, bytes or a `SLIP39Entropy`.
     * @param language - The language, `'english'`.
     * @param options - `groupThreshold`, `groups`, `passphrase`, `extendable`, `iterationExponent` (see `encode`).
     * @returns {string} The shares, one per line.
     */
    static fromEntropy(entropy: string | Uint8Array | Entropy, language?: string, options?: MnemonicOptionsInterface): string;
    /**
     * Parses SLIP39 groups into `[threshold, count]` pairs.
     *
     * Each group is a `[threshold, count]` pair or a `"threshold/count"` string, and a string
     * of groups is separated by commas, like `"2/3,3/5"`.
     *
     * @param groups - The groups.
     * @returns {[number, number][]} The parsed groups, e.g. `[[2, 3], [3, 5]]`.
     */
    static parseGroups(groups: SLIP39GroupsType): [number, number][];
    /**
     * Splits the entropy (master secret) into SLIP39 shares.
     *
     * @param entropy - The master secret as hex or bytes (128, 160, 192, 224, 256 or 512 bits).
     * @param language - The language, `'english'`.
     * @param options.groupThreshold - The number of groups needed to recover (default 1).
     * @param options.groups - The groups (default `[[1, 1]]`, a single share).
     * @param options.passphrase - The passphrase that encrypts the master secret (default `''`).
     * @param options.extendable - Whether more shares can be made later for the same secret (default `true`).
     * @param options.iterationExponent - The encryption iteration exponent (default 1).
     * @returns {string} The shares, one per line, group by group.
     */
    static encode(entropy: string | Uint8Array, language?: string, options?: MnemonicOptionsInterface): string;
    /**
     * Recovers the entropy (master secret) from enough SLIP39 shares.
     *
     * The passphrase is not checked: every passphrase recovers a valid, different master
     * secret, so the wrong passphrase opens a different wallet.
     *
     * @param mnemonic - The shares; more than the thresholds need is fine.
     * @param options.passphrase - The passphrase used when the shares were made (default `''`).
     * @returns {string} The master secret as hex.
     */
    static decode(mnemonic: string | string[], options?: MnemonicOptionsInterface): string;
    /**
     * Picks exactly enough shares to recover the master secret: the first `memberThreshold`
     * shares of the first `groupThreshold` complete groups. Users can then pass every share
     * they have, also more than the thresholds need. When the shares are not enough (or not
     * readable), they are returned unchanged, so the recovery reports the real problem.
     *
     * @param shares - The normalized shares.
     * @returns {string[]} The shares to combine.
     */
    static select(shares: string[]): string[];
    /**
     * Backs up a BIP39 mnemonic as SLIP39 shares.
     *
     * The shares hold the BIP39 entropy, so `toBIP39` recovers the same BIP39 words, which
     * then open the same wallet on every chain that accepts BIP39. These shares are a backup
     * of the BIP39 words: used directly as SLIP39 shares, they open a different wallet.
     *
     * @param mnemonic - The BIP39 mnemonic words or a `BIP39Mnemonic`.
     * @param options - `groupThreshold`, `groups`, `passphrase`, `extendable`, `iterationExponent` (see `encode`).
     * @returns {string} The shares, one per line.
     */
    static fromBIP39(mnemonic: string | BIP39Mnemonic, options?: MnemonicOptionsInterface): string;
    /**
     * Recovers the BIP39 mnemonic backed up with `fromBIP39`.
     *
     * @param mnemonic - Enough shares, or a `SLIP39Mnemonic`.
     * @param options - `passphrase` used when the shares were made.
     * @param language - The BIP39 language of the recovered words (default `'english'`).
     * @returns {string} The BIP39 mnemonic words.
     */
    static toBIP39(mnemonic: string | string[] | SLIP39Mnemonic, options?: MnemonicOptionsInterface, language?: string): string;
    /**
     * Checks if a single share is well formed, with a valid checksum.
     *
     * @param share - One share.
     * @returns {boolean} `true` if the share is well formed.
     */
    static isValidShare(share: string): boolean;
    /**
     * Finds the language of the shares, checking the words of every share.
     *
     * @param mnemonic - The normalized shares.
     * @param wordLists - Optional word lists.
     * @returns {[string[], string]} The word list and its language.
     */
    static findLanguage(mnemonic: string[], wordLists?: Record<string, string[]>): [string[], string];
    /**
     * Normalizes the shares: a string with one share per line (or shares separated by
     * commas or semicolons), or a list of shares, each in lower case with single spaces.
     *
     * @param mnemonic - The shares.
     * @returns {string[]} The normalized shares.
     */
    static normalize(mnemonic: string | string[]): string[];
}
//# sourceMappingURL=mnemonic.d.ts.map