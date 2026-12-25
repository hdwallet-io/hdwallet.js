"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.SLIP39Mnemonic = exports.SLIP39_MNEMONIC_LANGUAGES = exports.SLIP39_MNEMONIC_WORDS = void 0;
const mnemonic_js_1 = require("../mnemonic.js");
const mnemonic_js_2 = require("../bip39/mnemonic.js");
const index_js_1 = require("../../entropies/index.js");
const utils_js_1 = require("../../utils.js");
const exceptions_js_1 = require("../../exceptions.js");
const shamir_js_1 = require("../../libs/shamir.js");
const english_js_1 = require("./wordlists/english.js");
exports.SLIP39_MNEMONIC_WORDS = {
    TWENTY: 20,
    TWENTY_THREE: 23,
    TWENTY_SEVEN: 27,
    THIRTY: 30,
    THIRTY_THREE: 33,
    FIFTY_NINE: 59
};
exports.SLIP39_MNEMONIC_LANGUAGES = {
    ENGLISH: 'english'
};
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
class SLIP39Mnemonic extends mnemonic_js_1.Mnemonic {
    shares;
    static wordsList = [
        exports.SLIP39_MNEMONIC_WORDS.TWENTY,
        exports.SLIP39_MNEMONIC_WORDS.TWENTY_THREE,
        exports.SLIP39_MNEMONIC_WORDS.TWENTY_SEVEN,
        exports.SLIP39_MNEMONIC_WORDS.THIRTY,
        exports.SLIP39_MNEMONIC_WORDS.THIRTY_THREE,
        exports.SLIP39_MNEMONIC_WORDS.FIFTY_NINE
    ];
    static wordsToEntropyStrength = {
        [exports.SLIP39_MNEMONIC_WORDS.TWENTY]: index_js_1.SLIP39_ENTROPY_STRENGTHS.ONE_HUNDRED_TWENTY_EIGHT,
        [exports.SLIP39_MNEMONIC_WORDS.TWENTY_THREE]: index_js_1.SLIP39_ENTROPY_STRENGTHS.ONE_HUNDRED_SIXTY,
        [exports.SLIP39_MNEMONIC_WORDS.TWENTY_SEVEN]: index_js_1.SLIP39_ENTROPY_STRENGTHS.ONE_HUNDRED_NINETY_TWO,
        [exports.SLIP39_MNEMONIC_WORDS.THIRTY]: index_js_1.SLIP39_ENTROPY_STRENGTHS.TWO_HUNDRED_TWENTY_FOUR,
        [exports.SLIP39_MNEMONIC_WORDS.THIRTY_THREE]: index_js_1.SLIP39_ENTROPY_STRENGTHS.TWO_HUNDRED_FIFTY_SIX,
        [exports.SLIP39_MNEMONIC_WORDS.FIFTY_NINE]: index_js_1.SLIP39_ENTROPY_STRENGTHS.FIVE_HUNDRED_TWELVE
    };
    static languages = Object.values(exports.SLIP39_MNEMONIC_LANGUAGES);
    static wordLists = {
        [exports.SLIP39_MNEMONIC_LANGUAGES.ENGLISH]: english_js_1.WORDLIST
    };
    /**
     * Initialize a SLIP39 mnemonic from its shares.
     *
     * @param mnemonic - The shares, one per line (or separated by commas or semicolons), or a list of shares.
     * @param options - `passphrase` used to recover the master secret.
     */
    constructor(mnemonic, options = {}) {
        super(mnemonic, options);
        this.shares = [...this.mnemonic];
        this.words = this.shares[0].split(' ').length;
        this.language = exports.SLIP39_MNEMONIC_LANGUAGES.ENGLISH;
    }
    /**
     * Get the name of the mnemonic class.
     * @returns {string} `'SLIP39'`.
     */
    static getName() {
        return 'SLIP39';
    }
    /**
     * Get the shares, one share per line.
     * @returns {string} The shares.
     */
    getMnemonic() {
        return this.shares.join('\n');
    }
    /**
     * Get the shares as a list.
     * @returns {string[]} The shares.
     */
    getShares() {
        return [...this.shares];
    }
    /**
     * Generates a random master secret and splits it into SLIP39 shares with the given
     * number of words each (a single 1-of-1 share by default).
     *
     * @param words - Words per share: 20, 23, 27, 30, 33 or 59.
     * @param language - The language, `'english'`.
     * @param options - `groupThreshold`, `groups`, `passphrase`, `extendable`, `iterationExponent` (see `encode`).
     * @returns {string} The shares, one per line.
     */
    static fromWords(words, language = exports.SLIP39_MNEMONIC_LANGUAGES.ENGLISH, options = {}) {
        if (!this.wordsList.includes(words)) {
            throw new exceptions_js_1.MnemonicError('Invalid mnemonic words number', { expected: this.wordsList, got: words });
        }
        return this.fromEntropy(index_js_1.SLIP39Entropy.generate(this.wordsToEntropyStrength[words]), language, options);
    }
    /**
     * Splits the entropy (master secret) into SLIP39 shares.
     *
     * @param entropy - The master secret as hex, bytes or a `SLIP39Entropy`.
     * @param language - The language, `'english'`.
     * @param options - `groupThreshold`, `groups`, `passphrase`, `extendable`, `iterationExponent` (see `encode`).
     * @returns {string} The shares, one per line.
     */
    static fromEntropy(entropy, language = exports.SLIP39_MNEMONIC_LANGUAGES.ENGLISH, options = {}) {
        if (typeof entropy === 'string' || entropy instanceof Uint8Array) {
            return this.encode(entropy, language, options);
        }
        else if (entropy instanceof index_js_1.SLIP39Entropy) {
            return this.encode(entropy.getEntropy(), language, options);
        }
        throw new exceptions_js_1.EntropyError('Invalid entropy instance', {
            expected: ['string', 'Uint8Array', 'SLIP39Entropy'], got: typeof entropy
        });
    }
    /**
     * Parses SLIP39 groups into `[threshold, count]` pairs.
     *
     * Each group is a `[threshold, count]` pair or a `"threshold/count"` string, and a string
     * of groups is separated by commas, like `"2/3,3/5"`.
     *
     * @param groups - The groups.
     * @returns {[number, number][]} The parsed groups, e.g. `[[2, 3], [3, 5]]`.
     */
    static parseGroups(groups) {
        const list = typeof groups === 'string' ? groups.split(',').filter((group) => group.trim()) : groups;
        const parsed = [];
        for (const group of list) {
            let threshold, count;
            if (typeof group === 'string') {
                const match = /^\s*(\d+)\s*\/\s*(\d+)\s*$/.exec(group);
                if (!match) {
                    throw new exceptions_js_1.MnemonicError('Invalid SLIP39 group, expected threshold/count like 2/3', { got: group });
                }
                threshold = parseInt(match[1], 10);
                count = parseInt(match[2], 10);
            }
            else {
                threshold = Number(group[0]);
                count = Number(group[1]);
            }
            if (!(Number.isInteger(threshold) && Number.isInteger(count) && 1 <= threshold && threshold <= count)) {
                throw new exceptions_js_1.MnemonicError('Invalid SLIP39 group threshold', {
                    expected: `1 <= threshold <= ${count}`, got: threshold
                });
            }
            parsed.push([threshold, count]);
        }
        if (!parsed.length) {
            throw new exceptions_js_1.MnemonicError('SLIP39 needs at least one group');
        }
        return parsed;
    }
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
    static encode(entropy, language = exports.SLIP39_MNEMONIC_LANGUAGES.ENGLISH, options = {}) {
        if (!this.isValidLanguage(language)) {
            throw new exceptions_js_1.MnemonicError('Invalid language', { expected: this.languages, got: language });
        }
        let masterSecret;
        try {
            masterSecret = typeof entropy === 'string' ? (0, utils_js_1.hexToBytes)(entropy) : entropy;
        }
        catch (error) {
            throw new exceptions_js_1.EntropyError('Invalid entropy data');
        }
        if (!index_js_1.SLIP39Entropy.isValidBytesStrength(masterSecret.length)) {
            throw new exceptions_js_1.EntropyError('Unsupported entropy strength', {
                expected: index_js_1.SLIP39Entropy.strengths, got: masterSecret.length * 8
            });
        }
        const groups = this.parseGroups(options.groups ?? [[1, 1]]);
        const groupThreshold = options.groupThreshold ?? 1;
        if (!(Number.isInteger(groupThreshold) && 1 <= groupThreshold && groupThreshold <= groups.length)) {
            throw new exceptions_js_1.MnemonicError('Invalid SLIP39 group threshold', {
                expected: `1 <= group threshold <= ${groups.length}`, got: groupThreshold
            });
        }
        let groupShares;
        try {
            groupShares = (0, shamir_js_1.generateMnemonics)(groupThreshold, groups, masterSecret, new TextEncoder().encode(options.passphrase ?? ''), options.extendable ?? true, options.iterationExponent ?? 1);
        }
        catch (error) {
            throw new exceptions_js_1.MnemonicError(`Unable to create SLIP39 shares: ${error.message}`);
        }
        return groupShares.flat().join('\n');
    }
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
    static decode(mnemonic, options = {}) {
        const shares = this.select(this.normalize(mnemonic));
        try {
            return (0, utils_js_1.bytesToHex)((0, shamir_js_1.combineMnemonics)(shares, new TextEncoder().encode(options.passphrase ?? '')));
        }
        catch (error) {
            throw new exceptions_js_1.MnemonicError(`Unable to recover SLIP39 shares: ${error.message}`);
        }
    }
    /**
     * Picks exactly enough shares to recover the master secret: the first `memberThreshold`
     * shares of the first `groupThreshold` complete groups. Users can then pass every share
     * they have, also more than the thresholds need. When the shares are not enough (or not
     * readable), they are returned unchanged, so the recovery reports the real problem.
     *
     * @param shares - The normalized shares.
     * @returns {string[]} The shares to combine.
     */
    static select(shares) {
        let parsed;
        try {
            parsed = shares.map((share) => [share, shamir_js_1.Share.fromMnemonic(share)]);
        }
        catch {
            return shares;
        }
        if (!parsed.length || new Set(parsed.map(([, info]) => info.commonParameters())).size !== 1) {
            return shares;
        }
        const groups = new Map();
        for (const [share, info] of parsed) {
            if (!groups.has(info.groupIndex))
                groups.set(info.groupIndex, []);
            const members = groups.get(info.groupIndex);
            const same = members.filter(([, member]) => member.index === info.index).map(([known]) => known);
            if (same.length && same[0] !== share) { // Same member index, different share
                return shares;
            }
            if (members.length && members[0][1].memberThreshold !== info.memberThreshold) {
                return shares;
            }
            if (!same.length) {
                members.push([share, info]);
            }
        }
        const groupThreshold = parsed[0][1].groupThreshold;
        const complete = Array.from(groups.values()).filter((members) => members.length >= members[0][1].memberThreshold);
        if (complete.length < groupThreshold) {
            return shares;
        }
        return complete.slice(0, groupThreshold).flatMap((members) => members.slice(0, members[0][1].memberThreshold).map(([share]) => share));
    }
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
    static fromBIP39(mnemonic, options = {}) {
        const words = mnemonic instanceof mnemonic_js_2.BIP39Mnemonic ? mnemonic.getMnemonic() : mnemonic;
        if (!mnemonic_js_2.BIP39Mnemonic.isValid(words)) {
            throw new exceptions_js_1.MnemonicError('Invalid BIP39 mnemonic words');
        }
        return this.encode(mnemonic_js_2.BIP39Mnemonic.decode(words), exports.SLIP39_MNEMONIC_LANGUAGES.ENGLISH, options);
    }
    /**
     * Recovers the BIP39 mnemonic backed up with `fromBIP39`.
     *
     * @param mnemonic - Enough shares, or a `SLIP39Mnemonic`.
     * @param options - `passphrase` used when the shares were made.
     * @param language - The BIP39 language of the recovered words (default `'english'`).
     * @returns {string} The BIP39 mnemonic words.
     */
    static toBIP39(mnemonic, options = {}, language = 'english') {
        const shares = mnemonic instanceof SLIP39Mnemonic ? mnemonic.getShares() : mnemonic;
        const entropy = this.decode(shares, options);
        try {
            return mnemonic_js_2.BIP39Mnemonic.fromEntropy(entropy, language);
        }
        catch (error) {
            if (error instanceof exceptions_js_1.BaseError || error instanceof Error) {
                throw new exceptions_js_1.MnemonicError('These SLIP39 shares do not hold a BIP39 backup', {
                    detail: error.message
                });
            }
            throw error;
        }
    }
    /**
     * Checks if a single share is well formed, with a valid checksum.
     *
     * @param share - One share.
     * @returns {boolean} `true` if the share is well formed.
     */
    static isValidShare(share) {
        try {
            shamir_js_1.Share.fromMnemonic(share.toLowerCase().trim().split(/\s+/).join(' '));
            return true;
        }
        catch {
            return false;
        }
    }
    /**
     * Finds the language of the shares, checking the words of every share.
     *
     * @param mnemonic - The normalized shares.
     * @param wordLists - Optional word lists.
     * @returns {[string[], string]} The word list and its language.
     */
    static findLanguage(mnemonic, wordLists) {
        return super.findLanguage(mnemonic.flatMap((share) => share.split(' ')), wordLists);
    }
    /**
     * Normalizes the shares: a string with one share per line (or shares separated by
     * commas or semicolons), or a list of shares, each in lower case with single spaces.
     *
     * @param mnemonic - The shares.
     * @returns {string[]} The normalized shares.
     */
    static normalize(mnemonic) {
        const list = typeof mnemonic === 'string' ? mnemonic.split(/[\n\r,;]+/) : mnemonic;
        return list.filter((share) => share.trim()).map((share) => share.toLowerCase().trim().split(/\s+/).join(' '));
    }
}
exports.SLIP39Mnemonic = SLIP39Mnemonic;
//# sourceMappingURL=mnemonic.js.map