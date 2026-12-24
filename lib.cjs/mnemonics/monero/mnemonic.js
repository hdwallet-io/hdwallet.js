"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.MoneroMnemonic = exports.MONERO_MNEMONIC_LANGUAGES = exports.MONERO_MNEMONIC_WORDS = void 0;
const mnemonic_js_1 = require("../mnemonic.js");
const index_js_1 = require("../../entropies/index.js");
const crypto_js_1 = require("../../crypto.js");
const utils_js_1 = require("../../utils.js");
const exceptions_js_1 = require("../../exceptions.js");
const index_js_2 = require("./wordlists/index.js");
exports.MONERO_MNEMONIC_WORDS = {
    TWELVE: 12,
    THIRTEEN: 13,
    TWENTY_FOUR: 24,
    TWENTY_FIVE: 25,
};
exports.MONERO_MNEMONIC_LANGUAGES = {
    CHINESE_SIMPLIFIED: 'chinese-simplified',
    DUTCH: 'dutch',
    ENGLISH: 'english',
    FRENCH: 'french',
    GERMAN: 'german',
    ITALIAN: 'italian',
    JAPANESE: 'japanese',
    PORTUGUESE: 'portuguese',
    RUSSIAN: 'russian',
    SPANISH: 'spanish',
};
/**
 * MoneroMnemonic
 *
 * Implements the Monero-specific mnemonic system which supports multiple languages
 * and variable word counts (12, 13, 24, or 25 words). Provides encoding and decoding
 * between entropy and mnemonic phrases with optional checksum validation.
 */
class MoneroMnemonic extends mnemonic_js_1.Mnemonic {
    static wordBitLength = 11;
    static wordsList = [
        exports.MONERO_MNEMONIC_WORDS.TWELVE,
        exports.MONERO_MNEMONIC_WORDS.THIRTEEN,
        exports.MONERO_MNEMONIC_WORDS.TWENTY_FOUR,
        exports.MONERO_MNEMONIC_WORDS.TWENTY_FIVE
    ];
    static wordsToStrength = {
        12: index_js_1.MONERO_ENTROPY_STRENGTHS.ONE_HUNDRED_TWENTY_EIGHT,
        13: index_js_1.MONERO_ENTROPY_STRENGTHS.ONE_HUNDRED_TWENTY_EIGHT,
        24: index_js_1.MONERO_ENTROPY_STRENGTHS.TWO_HUNDRED_FIFTY_SIX,
        25: index_js_1.MONERO_ENTROPY_STRENGTHS.TWO_HUNDRED_FIFTY_SIX
    };
    static checksumWordCounts = [
        exports.MONERO_MNEMONIC_WORDS.THIRTEEN,
        exports.MONERO_MNEMONIC_WORDS.TWENTY_FIVE
    ];
    static languages = Object.values(exports.MONERO_MNEMONIC_LANGUAGES);
    static languageUniquePrefixLengths = {
        [exports.MONERO_MNEMONIC_LANGUAGES.CHINESE_SIMPLIFIED]: 1,
        [exports.MONERO_MNEMONIC_LANGUAGES.DUTCH]: 4,
        [exports.MONERO_MNEMONIC_LANGUAGES.ENGLISH]: 3,
        [exports.MONERO_MNEMONIC_LANGUAGES.FRENCH]: 4,
        [exports.MONERO_MNEMONIC_LANGUAGES.GERMAN]: 4,
        [exports.MONERO_MNEMONIC_LANGUAGES.ITALIAN]: 4,
        [exports.MONERO_MNEMONIC_LANGUAGES.JAPANESE]: 3,
        [exports.MONERO_MNEMONIC_LANGUAGES.PORTUGUESE]: 4,
        [exports.MONERO_MNEMONIC_LANGUAGES.RUSSIAN]: 4,
        [exports.MONERO_MNEMONIC_LANGUAGES.SPANISH]: 4,
    };
    static wordLists = {
        [exports.MONERO_MNEMONIC_LANGUAGES.CHINESE_SIMPLIFIED]: index_js_2.MONERO_CHINESE_SIMPLIFIED_WORDLIST,
        [exports.MONERO_MNEMONIC_LANGUAGES.DUTCH]: index_js_2.MONERO_DUTCH_WORDLIST,
        [exports.MONERO_MNEMONIC_LANGUAGES.ENGLISH]: index_js_2.MONERO_ENGLISH_WORDLIST,
        [exports.MONERO_MNEMONIC_LANGUAGES.FRENCH]: index_js_2.MONERO_FRENCH_WORDLIST,
        [exports.MONERO_MNEMONIC_LANGUAGES.GERMAN]: index_js_2.MONERO_GERMAN_WORDLIST,
        [exports.MONERO_MNEMONIC_LANGUAGES.ITALIAN]: index_js_2.MONERO_ITALIAN_WORDLIST,
        [exports.MONERO_MNEMONIC_LANGUAGES.JAPANESE]: index_js_2.MONERO_JAPANESE_WORDLIST,
        [exports.MONERO_MNEMONIC_LANGUAGES.PORTUGUESE]: index_js_2.MONERO_PORTUGUESE_WORDLIST,
        [exports.MONERO_MNEMONIC_LANGUAGES.RUSSIAN]: index_js_2.MONERO_RUSSIAN_WORDLIST,
        [exports.MONERO_MNEMONIC_LANGUAGES.SPANISH]: index_js_2.MONERO_SPANISH_WORDLIST
    };
    /**
     * Returns the name of this mnemonic type.
     * @returns {string} `"Monero"`
     */
    static getName() {
        return 'Monero';
    }
    /**
     * Generates a mnemonic phrase from a given word count.
     *
     * @param {number} count - The number of words (12, 13, 24, or 25).
     * @param {string} language - The language of the mnemonic (must be one of `MONERO_MNEMONIC_LANGUAGES`).
     * @returns {string} Mnemonic phrase.
     * @throws {MnemonicError} If the word count is invalid.
     */
    static fromWords(count, language) {
        if (!this.wordsList.includes(count)) {
            throw new exceptions_js_1.MnemonicError('Invalid word count', { expected: this.wordsList, got: count });
        }
        let options = {};
        if (this.checksumWordCounts.includes(count)) {
            options = { checksum: true };
        }
        const strength = this.wordsToStrength[count];
        const entropyBytes = index_js_1.MoneroEntropy.generate(strength);
        return this.encode(entropyBytes, language, options);
    }
    /**
     * Generates a mnemonic phrase from entropy.
     *
     * @param {string | Uint8Array | Entropy} entropy - Entropy in hex, bytes, or Entropy object.
     * @param {string} language - Target language for words.
     * @param {MnemonicOptionsInterface} [options={}] - Options (e.g., checksum).
     * @returns {string} Mnemonic phrase.
     */
    static fromEntropy(entropy, language, options = {}) {
        let raw;
        if (typeof entropy === 'string') {
            raw = (0, utils_js_1.hexToBytes)(entropy);
        }
        else if (entropy instanceof Uint8Array) {
            raw = entropy;
        }
        else {
            raw = (0, utils_js_1.hexToBytes)(entropy.getEntropy());
        }
        return this.encode(raw, language, options);
    }
    /**
     * Encodes raw entropy bytes into a Monero mnemonic phrase.
     *
     * @param {string | Uint8Array} entropy - Raw entropy.
     * @param {string} language - Language for the mnemonic.
     * @param {MnemonicOptionsInterface} [options={}] - Options, supports `{ checksum: true }`.
     * @returns {string} Encoded mnemonic phrase.
     * @throws {EntropyError} If entropy length is invalid.
     * @throws {Error} If the wordlist length is incorrect.
     */
    static encode(entropy, language, options = {}) {
        const entropyBytes = (0, utils_js_1.getBytes)(entropy);
        if (!index_js_1.MoneroEntropy.isValidBytesStrength(entropyBytes.length)) {
            throw new exceptions_js_1.EntropyError('Wrong entropy strength', { expected: index_js_1.MoneroEntropy.strengths, got: entropyBytes.length * 8 });
        }
        const rawList = this.getWordsListByLanguage(language, this.wordLists);
        const wordList = this.normalize(rawList);
        if (wordList.length !== 1626) {
            throw new Error(`Expected 1626 words in list for '${language}', got ${wordList.length}`);
        }
        const mnemonic = [];
        for (let i = 0; i < entropyBytes.length; i += 4) {
            const chunk = entropyBytes.slice(i, i + 4);
            mnemonic.push(...(0, utils_js_1.bytesChunkToWords)(chunk, wordList, 'little'));
        }
        if (options.checksum) {
            mnemonic.push(this.checksumWord(mnemonic, language));
        }
        return this.normalize(mnemonic).join(' ');
    }
    /**
     * Decodes a Monero mnemonic phrase into entropy.
     *
     * @param {string | string[]} input - Mnemonic phrase as string or array of words.
     * @param {MnemonicOptionsInterface} [options={}] - Options (checksum validation).
     * @returns {string} Hex string of entropy.
     * @throws {MnemonicError} If mnemonic length is invalid.
     * @throws {ChecksumError} If checksum is invalid.
     */
    static decode(input, options = {}) {
        const words = this.normalize(input);
        const count = words.length;
        if (!this.wordsList.includes(count)) {
            throw new exceptions_js_1.MnemonicError('Invalid word count', { expected: this.wordsList, got: count });
        }
        const [wordsList, language] = this.findLanguage(words, this.wordLists);
        if (wordsList.length !== 1626) {
            throw new Error(`Expected 1626 words in list for '${language}', got ${wordsList.length}`);
        }
        const phraseWords = [...words];
        if (this.checksumWordCounts.includes(count)) {
            const last = phraseWords.pop();
            const expected = this.checksumWord(phraseWords, language);
            if (last !== expected) {
                throw new exceptions_js_1.ChecksumError('Invalid checksum', { expected, got: last });
            }
        }
        const buffers = [];
        for (let i = 0; i < phraseWords.length; i += 3) {
            const [w1, w2, w3] = phraseWords.slice(i, i + 3);
            const chunk = (0, utils_js_1.wordsToBytesChunk)(w1, w2, w3, wordsList, 'little');
            buffers.push((0, utils_js_1.getBytes)(chunk));
        }
        return (0, utils_js_1.bytesToHex)((0, utils_js_1.concatBytes)(...buffers), false);
    }
    /**
     * Finds the checksum word of the given normalized mnemonic words.
     *
     * Monero hashes the unique prefixes of the words as they are written in its word list, composed (NFC)
     * and with capital letters (German), not of the decomposed and lowercase words used for the lookup.
     *
     * @param {string[]} mnemonic - The normalized mnemonic words without the checksum word.
     * @param {string} language - The language of the mnemonic.
     * @returns {string} The checksum word, one of the given words.
     */
    static checksumWord(mnemonic, language) {
        const wordsList = this.getWordsListByLanguage(language, this.wordLists);
        const normalizedWordsList = this.normalize(wordsList);
        const originalWords = new Map(normalizedWordsList.map((word, index) => [word, wordsList[index]]));
        const uniquePrefixLength = this.languageUniquePrefixLengths[language];
        const prefixes = mnemonic.map(word => {
            const originalWord = originalWords.get(word);
            if (originalWord === undefined) {
                throw new exceptions_js_1.MnemonicError(`Unknown word '${word}'`);
            }
            // Slice code points, not UTF-16 code units, like Python
            return Array.from(originalWord.normalize('NFC')).slice(0, uniquePrefixLength).join('');
        }).join('');
        const index = (0, utils_js_1.bytesToInteger)((0, crypto_js_1.crc32)(prefixes)) % BigInt(mnemonic.length);
        return mnemonic[Number(index)];
    }
    /**
     * Normalizes mnemonic input into a lowercase word array.
     *
     * @param {string | string[]} input - Mnemonic phrase (string or array).
     * @returns {string[]} Normalized words.
     */
    static normalize(input) {
        const arr = typeof input === 'string' ? input.trim().split(/\s+/) : input;
        return arr.map(w => w.normalize('NFKD').toLowerCase());
    }
}
exports.MoneroMnemonic = MoneroMnemonic;
//# sourceMappingURL=mnemonic.js.map