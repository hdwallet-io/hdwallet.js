"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.ElectrumV2Mnemonic = exports.ELECTRUM_V2_MNEMONIC_TYPES = exports.ELECTRUM_V2_MNEMONIC_LANGUAGES = exports.ELECTRUM_V2_MNEMONIC_WORDS = void 0;
const mnemonic_js_1 = require("../../mnemonic.js");
const mnemonic_js_2 = require("../../bip39/mnemonic.js");
const mnemonic_js_3 = require("../v1/mnemonic.js");
const index_js_1 = require("../../../entropies/index.js");
const crypto_js_1 = require("../../../crypto.js");
const utils_js_1 = require("../../../utils.js");
const exceptions_js_1 = require("../../../exceptions.js");
const index_js_2 = require("./wordlists/index.js");
exports.ELECTRUM_V2_MNEMONIC_WORDS = {
    TWELVE: 12,
    TWENTY_FOUR: 24
};
exports.ELECTRUM_V2_MNEMONIC_LANGUAGES = {
    CHINESE_SIMPLIFIED: 'chinese-simplified',
    ENGLISH: 'english',
    PORTUGUESE: 'portuguese',
    SPANISH: 'spanish'
};
exports.ELECTRUM_V2_MNEMONIC_TYPES = {
    STANDARD: 'standard',
    SEGWIT: 'segwit',
    STANDARD_2FA: 'standard-2fa',
    SEGWIT_2FA: 'segwit-2fa'
};
/**
 * Electrum V2 Mnemonic implementation.
 *
 * Provides methods for:
 * - Generating mnemonics from entropy or directly from word count.
 * - Encoding and decoding mnemonics.
 * - Validating Electrum V2 mnemonics against BIP39 and Electrum V1.
 * - Supporting multiple languages and mnemonic types (Standard, SegWit, 2FA).
 */
// Code point ranges that Electrum treats as CJK, see CJK_INTERVALS in electrum/mnemonic.py
const CJK_INTERVALS = [
    [0x4E00, 0x9FFF], // CJK Unified Ideographs
    [0x3400, 0x4DBF], // CJK Unified Ideographs Extension A
    [0x20000, 0x2A6DF], // CJK Unified Ideographs Extension B
    [0x2A700, 0x2B73F], // CJK Unified Ideographs Extension C
    [0x2B740, 0x2B81F], // CJK Unified Ideographs Extension D
    [0xF900, 0xFAFF], // CJK Compatibility Ideographs
    [0x2F800, 0x2FA1D], // CJK Compatibility Ideographs Supplement
    [0x3190, 0x319F], // Kanbun
    [0x2E80, 0x2EFF], // CJK Radicals Supplement
    [0x2F00, 0x2FDF], // CJK Radicals
    [0x31C0, 0x31EF], // CJK Strokes
    [0x2FF0, 0x2FFF], // Ideographic Description Characters
    [0xE0100, 0xE01EF], // Variation Selectors Supplement
    [0x3100, 0x312F], // Bopomofo
    [0x31A0, 0x31BF], // Bopomofo Extended
    [0xFF00, 0xFFEF], // Halfwidth and Fullwidth Forms
    [0x3040, 0x309F], // Hiragana
    [0x30A0, 0x30FF], // Katakana
    [0x31F0, 0x31FF], // Katakana Phonetic Extensions
    [0x1B000, 0x1B0FF], // Kana Supplement
    [0xAC00, 0xD7AF], // Hangul Syllables
    [0x1100, 0x11FF], // Hangul Jamo
    [0xA960, 0xA97F], // Hangul Jamo Extended A
    [0xD7B0, 0xD7FF], // Hangul Jamo Extended B
    [0x3130, 0x318F], // Hangul Compatibility Jamo
    [0xA4D0, 0xA4FF], // Lisu
    [0x16F00, 0x16F9F], // Miao
    [0xA000, 0xA48F], // Yi Syllables
    [0xA490, 0xA4CF] // Yi Radicals
];
// Code point ranges with a non-zero canonical combining class (Unicode 16.0), the characters that
// Electrum's normalize_text removes with unicodedata.combining()
const COMBINING_RANGES = [
    [0x300, 0x34E], [0x350, 0x36F], [0x483, 0x487], [0x591, 0x5BD], [0x5BF, 0x5BF], [0x5C1, 0x5C2], [0x5C4, 0x5C5],
    [0x5C7, 0x5C7], [0x610, 0x61A], [0x64B, 0x65F], [0x670, 0x670], [0x6D6, 0x6DC], [0x6DF, 0x6E4], [0x6E7, 0x6E8],
    [0x6EA, 0x6ED], [0x711, 0x711], [0x730, 0x74A], [0x7EB, 0x7F3], [0x7FD, 0x7FD], [0x816, 0x819], [0x81B, 0x823],
    [0x825, 0x827], [0x829, 0x82D], [0x859, 0x85B], [0x897, 0x89F], [0x8CA, 0x8E1], [0x8E3, 0x8FF], [0x93C, 0x93C],
    [0x94D, 0x94D], [0x951, 0x954], [0x9BC, 0x9BC], [0x9CD, 0x9CD], [0x9FE, 0x9FE], [0xA3C, 0xA3C], [0xA4D, 0xA4D],
    [0xABC, 0xABC], [0xACD, 0xACD], [0xB3C, 0xB3C], [0xB4D, 0xB4D], [0xBCD, 0xBCD], [0xC3C, 0xC3C], [0xC4D, 0xC4D],
    [0xC55, 0xC56], [0xCBC, 0xCBC], [0xCCD, 0xCCD], [0xD3B, 0xD3C], [0xD4D, 0xD4D], [0xDCA, 0xDCA], [0xE38, 0xE3A],
    [0xE48, 0xE4B], [0xEB8, 0xEBA], [0xEC8, 0xECB], [0xF18, 0xF19], [0xF35, 0xF35], [0xF37, 0xF37], [0xF39, 0xF39],
    [0xF71, 0xF72], [0xF74, 0xF74], [0xF7A, 0xF7D], [0xF80, 0xF80], [0xF82, 0xF84], [0xF86, 0xF87], [0xFC6, 0xFC6],
    [0x1037, 0x1037], [0x1039, 0x103A], [0x108D, 0x108D], [0x135D, 0x135F], [0x1714, 0x1715], [0x1734, 0x1734],
    [0x17D2, 0x17D2], [0x17DD, 0x17DD], [0x18A9, 0x18A9], [0x1939, 0x193B], [0x1A17, 0x1A18], [0x1A60, 0x1A60],
    [0x1A75, 0x1A7C], [0x1A7F, 0x1A7F], [0x1AB0, 0x1ABD], [0x1ABF, 0x1ACE], [0x1B34, 0x1B34], [0x1B44, 0x1B44],
    [0x1B6B, 0x1B73], [0x1BAA, 0x1BAB], [0x1BE6, 0x1BE6], [0x1BF2, 0x1BF3], [0x1C37, 0x1C37], [0x1CD0, 0x1CD2],
    [0x1CD4, 0x1CE0], [0x1CE2, 0x1CE8], [0x1CED, 0x1CED], [0x1CF4, 0x1CF4], [0x1CF8, 0x1CF9], [0x1DC0, 0x1DFF],
    [0x20D0, 0x20DC], [0x20E1, 0x20E1], [0x20E5, 0x20F0], [0x2CEF, 0x2CF1], [0x2D7F, 0x2D7F], [0x2DE0, 0x2DFF],
    [0x302A, 0x302F], [0x3099, 0x309A], [0xA66F, 0xA66F], [0xA674, 0xA67D], [0xA69E, 0xA69F], [0xA6F0, 0xA6F1],
    [0xA806, 0xA806], [0xA82C, 0xA82C], [0xA8C4, 0xA8C4], [0xA8E0, 0xA8F1], [0xA92B, 0xA92D], [0xA953, 0xA953],
    [0xA9B3, 0xA9B3], [0xA9C0, 0xA9C0], [0xAAB0, 0xAAB0], [0xAAB2, 0xAAB4], [0xAAB7, 0xAAB8], [0xAABE, 0xAABF],
    [0xAAC1, 0xAAC1], [0xAAF6, 0xAAF6], [0xABED, 0xABED], [0xFB1E, 0xFB1E], [0xFE20, 0xFE2F], [0x101FD, 0x101FD],
    [0x102E0, 0x102E0], [0x10376, 0x1037A], [0x10A0D, 0x10A0D], [0x10A0F, 0x10A0F], [0x10A38, 0x10A3A],
    [0x10A3F, 0x10A3F], [0x10AE5, 0x10AE6], [0x10D24, 0x10D27], [0x10D69, 0x10D6D], [0x10EAB, 0x10EAC],
    [0x10EFD, 0x10EFF], [0x10F46, 0x10F50], [0x10F82, 0x10F85], [0x11046, 0x11046], [0x11070, 0x11070],
    [0x1107F, 0x1107F], [0x110B9, 0x110BA], [0x11100, 0x11102], [0x11133, 0x11134], [0x11173, 0x11173],
    [0x111C0, 0x111C0], [0x111CA, 0x111CA], [0x11235, 0x11236], [0x112E9, 0x112EA], [0x1133B, 0x1133C],
    [0x1134D, 0x1134D], [0x11366, 0x1136C], [0x11370, 0x11374], [0x113CE, 0x113D0], [0x11442, 0x11442],
    [0x11446, 0x11446], [0x1145E, 0x1145E], [0x114C2, 0x114C3], [0x115BF, 0x115C0], [0x1163F, 0x1163F],
    [0x116B6, 0x116B7], [0x1172B, 0x1172B], [0x11839, 0x1183A], [0x1193D, 0x1193E], [0x11943, 0x11943],
    [0x119E0, 0x119E0], [0x11A34, 0x11A34], [0x11A47, 0x11A47], [0x11A99, 0x11A99], [0x11C3F, 0x11C3F],
    [0x11D42, 0x11D42], [0x11D44, 0x11D45], [0x11D97, 0x11D97], [0x11F41, 0x11F42], [0x1612F, 0x1612F],
    [0x16AF0, 0x16AF4], [0x16B30, 0x16B36], [0x16FF0, 0x16FF1], [0x1BC9E, 0x1BC9E], [0x1D165, 0x1D169],
    [0x1D16D, 0x1D172], [0x1D17B, 0x1D182], [0x1D185, 0x1D18B], [0x1D1AA, 0x1D1AD], [0x1D242, 0x1D244],
    [0x1E000, 0x1E006], [0x1E008, 0x1E018], [0x1E01B, 0x1E021], [0x1E023, 0x1E024], [0x1E026, 0x1E02A],
    [0x1E08F, 0x1E08F], [0x1E130, 0x1E136], [0x1E2AE, 0x1E2AE], [0x1E2EC, 0x1E2EF], [0x1E4EC, 0x1E4EF],
    [0x1E5EE, 0x1E5EF], [0x1E8D0, 0x1E8D6], [0x1E944, 0x1E94A]
];
function isCombining(character) {
    const codePoint = character.codePointAt(0);
    let low = 0, high = COMBINING_RANGES.length - 1;
    while (low <= high) {
        const middle = (low + high) >> 1;
        if (codePoint < COMBINING_RANGES[middle][0])
            high = middle - 1;
        else if (codePoint > COMBINING_RANGES[middle][1])
            low = middle + 1;
        else
            return true;
    }
    return false;
}
// The characters that Python's str.split() splits on, as Electrum splits with it
const PYTHON_WHITESPACE = /[\t\n\v\f\r\x1c-\x1f \x85\xa0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000]+/;
function isCJK(character) {
    if (character === undefined)
        return false;
    const codePoint = character.codePointAt(0);
    return CJK_INTERVALS.some(([start, end]) => start <= codePoint && codePoint <= end);
}
class ElectrumV2Mnemonic extends mnemonic_js_1.Mnemonic {
    static wordBitLength = 11;
    static wordsList = [
        exports.ELECTRUM_V2_MNEMONIC_WORDS.TWELVE,
        exports.ELECTRUM_V2_MNEMONIC_WORDS.TWENTY_FOUR
    ];
    static wordsToEntropyStrength = {
        12: index_js_1.ELECTRUM_V2_ENTROPY_STRENGTHS.ONE_HUNDRED_THIRTY_TWO,
        24: index_js_1.ELECTRUM_V2_ENTROPY_STRENGTHS.TWO_HUNDRED_SIXTY_FOUR
    };
    static languages = Object.values(exports.ELECTRUM_V2_MNEMONIC_LANGUAGES);
    static wordLists = {
        [exports.ELECTRUM_V2_MNEMONIC_LANGUAGES.CHINESE_SIMPLIFIED]: index_js_2.ELECTRUM_V2_CHINESE_SIMPLIFIED_WORDLIST,
        [exports.ELECTRUM_V2_MNEMONIC_LANGUAGES.ENGLISH]: index_js_2.ELECTRUM_V2_ENGLISH_WORDLIST,
        [exports.ELECTRUM_V2_MNEMONIC_LANGUAGES.PORTUGUESE]: index_js_2.ELECTRUM_V2_PORTUGUESE_WORDLIST,
        [exports.ELECTRUM_V2_MNEMONIC_LANGUAGES.SPANISH]: index_js_2.ELECTRUM_V2_SPANISH_WORDLIST
    };
    static mnemonicTypes = {
        [exports.ELECTRUM_V2_MNEMONIC_TYPES.STANDARD]: '01',
        [exports.ELECTRUM_V2_MNEMONIC_TYPES.SEGWIT]: '100',
        [exports.ELECTRUM_V2_MNEMONIC_TYPES.STANDARD_2FA]: '101',
        [exports.ELECTRUM_V2_MNEMONIC_TYPES.SEGWIT_2FA]: '102'
    };
    /**
     * Get the identifier name for this mnemonic scheme.
     * @returns `"Electrum-V2"`
     */
    static getName() {
        return 'Electrum-V2';
    }
    /**
     * Generate a mnemonic from a specified word count.
     *
     * @param count - Number of words (12 or 24)
     * @param language - Wordlist language
     * @param option - Mnemonic options (type + maxAttempts)
     * @returns A valid Electrum-V2 mnemonic string
     * @throws {MnemonicError} If word count is invalid
     */
    static fromWords(count, language, option = {
        mnemonicType: exports.ELECTRUM_V2_MNEMONIC_TYPES.STANDARD,
        maxAttempts: BigInt('1' + '0'.repeat(60))
    }) {
        if (!this.wordsList.includes(count)) {
            throw new exceptions_js_1.MnemonicError('Invalid mnemonic words number', {
                expected: this.wordsList,
                got: count,
            });
        }
        const entropyBytes = index_js_1.ElectrumV2Entropy.generate(this.wordsToEntropyStrength[count]);
        return this.fromEntropy(entropyBytes, language, option);
    }
    /**
     * Generate a mnemonic from entropy.
     *
     * @param entropy - Raw entropy (hex string, byte array, or Entropy object)
     * @param language - Wordlist language
     * @param option - Mnemonic options (type + maxAttempts)
     * @returns A valid Electrum-V2 mnemonic
     * @throws {EntropyError} If entropy bits are insufficient
     * @throws {MnemonicError} If mnemonic type is missing
     */
    static fromEntropy(entropy, language, option = {
        mnemonicType: exports.ELECTRUM_V2_MNEMONIC_TYPES.STANDARD,
        maxAttempts: BigInt('1' + '0'.repeat(60))
    }) {
        if (!option.mnemonicType) {
            throw new exceptions_js_1.MnemonicError('mnemonicType is required');
        }
        if (!option.maxAttempts) {
            option.maxAttempts = BigInt('1' + '0'.repeat(60));
        }
        let raw;
        if (typeof entropy === 'string') {
            raw = (0, utils_js_1.getBytes)(entropy);
        }
        else if (entropy instanceof Uint8Array) {
            raw = entropy;
        }
        else {
            raw = (0, utils_js_1.getBytes)(entropy.getEntropy());
        }
        if (!index_js_1.ElectrumV2Entropy.areEntropyBitsEnough(raw)) {
            throw new exceptions_js_1.EntropyError('Entropy bit length is not enough for generating a valid mnemonic');
        }
        const wordsList = this.normalize(this.getWordsListByLanguage(language, this.wordLists));
        const bip39List = this.normalize(this.getWordsListByLanguage(language, mnemonic_js_2.BIP39Mnemonic.wordLists));
        const bip39Index = Object.fromEntries(bip39List.map((w, i) => [w, i]));
        let ev1List = [];
        let ev1Index = {};
        try {
            ev1List = this.normalize(this.getWordsListByLanguage(language, mnemonic_js_3.ElectrumV1Mnemonic.wordLists));
            ev1Index = Object.fromEntries(ev1List.map((w, i) => [w, i]));
        }
        catch {
        }
        const baseEnt = (0, utils_js_1.bytesToInteger)(raw, false);
        // try offsets 0,1,2… up to maxAttempts
        for (let offset = BigInt(0); offset < option.maxAttempts; offset++) {
            const candidate = (0, utils_js_1.integerToBytes)(baseEnt + offset, raw.length, 'big');
            try {
                return this.encode(candidate, language, {
                    mnemonicType: option.mnemonicType,
                    wordsList: wordsList,
                    bip39List: bip39List,
                    bip39Index: bip39Index,
                    ev1List: ev1List,
                    ev1Index: ev1Index,
                    legacy: option.legacy
                });
            }
            catch (err) {
                if (err instanceof exceptions_js_1.EntropyError) {
                    continue;
                }
                throw err;
            }
        }
        throw new exceptions_js_1.MnemonicError('Unable to generate a valid mnemonic');
    }
    /**
     * Encode entropy into an Electrum-V2 mnemonic.
     *
     * @param entropy - Raw entropy (hex, bytes)
     * @param language - Wordlist language
     * @param option - Mnemonic options
     * @returns Mnemonic string
     * @throws {EntropyError} If entropy strength is invalid or clashes with BIP39/ElectrumV1
     */
    static encode(entropy, language, option = {
        mnemonicType: exports.ELECTRUM_V2_MNEMONIC_TYPES.STANDARD
    }) {
        if (!option.mnemonicType) {
            throw new exceptions_js_1.MnemonicError('mnemonicType is required');
        }
        const entropyBytes = (0, utils_js_1.getBytes)(entropy);
        let ent = (0, utils_js_1.bytesToInteger)(entropyBytes, false);
        if (!index_js_1.ElectrumV2Entropy.areEntropyBitsEnough(entropyBytes)) {
            throw new exceptions_js_1.EntropyError('Invalid entropy strength for V2');
        }
        const wl = option.wordsList ?? this.normalize(this.getWordsListByLanguage(language, this.wordLists));
        const mnemonic = [];
        // repeatedly mod/divide
        while (ent > BigInt(0)) {
            const idx = Number(ent % BigInt(wl.length));
            ent = ent / BigInt(wl.length);
            mnemonic.push(wl[idx]);
        }
        // Like Electrum, never generate a mnemonic that is also a valid BIP39 mnemonic
        if (mnemonic_js_2.BIP39Mnemonic.isValid(mnemonic, { wordsList: option.bip39List, wordsListWithIndex: option.bip39Index }) ||
            !this.isValid(mnemonic, {
                mnemonicType: option.mnemonicType, ev1List: option.ev1List, ev1Index: option.ev1Index, legacy: option.legacy
            })) {
            throw new exceptions_js_1.EntropyError('Entropy bytes are not suitable for generating a valid mnemonic');
        }
        return this.normalize(mnemonic).join(' ');
    }
    /**
     * Decode an Electrum-V2 mnemonic back into entropy.
     *
     * @param mnemonic - Mnemonic phrase
     * @param option - Mnemonic options (type required)
     * @returns Entropy as a string
     * @throws {MnemonicError} If mnemonic is invalid or word count is incorrect
     */
    static decode(mnemonic, option = {
        mnemonicType: exports.ELECTRUM_V2_MNEMONIC_TYPES.STANDARD
    }) {
        if (!option.mnemonicType) {
            throw new exceptions_js_1.MnemonicError('mnemonicType is required');
        }
        const words = this.normalize(mnemonic);
        if (!this.wordsList.includes(words.length)) {
            throw new exceptions_js_1.MnemonicError('Invalid mnemonic words count', {
                expected: this.wordsList, got: words.length,
            });
        }
        if (!this.isValid(words, option)) {
            throw new exceptions_js_1.MnemonicError(`Invalid ${option.mnemonicType} mnemonic words`);
        }
        const [wordsList] = this.findLanguage(words, this.wordLists);
        const idxMap = Object.fromEntries(wordsList.map((w, i) => [w, i]));
        let ent = BigInt(0);
        // reverse process: from last word to first
        for (const w of words.slice().reverse()) {
            ent = ent * BigInt(wordsList.length) + BigInt(idxMap[w]);
        }
        // convert bigint -> bytes -> hex
        const byteLen = Math.ceil(words.length * this.wordBitLength / 8);
        const buf = (0, utils_js_1.integerToBytes)(ent, byteLen, 'big');
        return (0, utils_js_1.bytesToString)(buf);
    }
    /**
     * Validate whether input is a valid Electrum-V2 mnemonic.
     *
     * @param input - Mnemonic words
     * @param option - Mnemonic options
     * @returns True if valid, false otherwise
     */
    static isValid(input, option = {
        mnemonicType: exports.ELECTRUM_V2_MNEMONIC_TYPES.STANDARD
    }) {
        // Like Electrum, a mnemonic that is also a valid BIP39 mnemonic can be valid
        if (mnemonic_js_3.ElectrumV1Mnemonic.isValid(input, {
            wordsList: option.ev1List, wordsListWithIndex: option.ev1Index
        })) {
            return false;
        }
        return this.isType(input, option.mnemonicType ?? exports.ELECTRUM_V2_MNEMONIC_TYPES.STANDARD, option.legacy ?? false);
    }
    /**
     * Check if a mnemonic belongs to the specified type.
     *
     * @param input - Mnemonic words
     * @param mnemonicType - Target mnemonic type
     * @returns True if mnemonic type matches
     */
    static isType(input, mnemonicType, legacy = false) {
        const text = typeof input === 'string' ? input : input.join(' ');
        const tag = (0, utils_js_1.bytesToString)((0, crypto_js_1.hmacSha512)((0, utils_js_1.toBuffer)('Seed version'), legacy ? this.normalize(text).join(' ') : this.normalizeText(text)));
        return tag.startsWith(this.mnemonicTypes[mnemonicType]);
    }
    /**
     * Get the mnemonic type from instance options.
     *
     * @returns The mnemonic type string
     * @throws {MnemonicError} If mnemonicType is not found
     */
    getMnemonicType() {
        if (!this.options?.mnemonicType) {
            throw new exceptions_js_1.MnemonicError('mnemonicType is not found');
        }
        return this.options?.mnemonicType;
    }
    /**
     * Whether the mnemonic is checked with the normalization of earlier hdwallet versions.
     *
     * @returns {boolean} True for the legacy normalization, false for Electrum's.
     */
    getLegacy() {
        return this.options?.legacy ?? false;
    }
    /**
     * Normalizes a mnemonic phrase or a passphrase the way Electrum does before hashing it
     * (`normalize_text` in electrum/mnemonic.py): NFKD, lower case, accents removed,
     * whitespace collapsed to single spaces and removed between CJK characters.
     *
     * @param {string} text - The mnemonic phrase or passphrase.
     * @returns {string} The normalized text.
     */
    static normalizeText(text) {
        const characters = [...text.normalize('NFKD').toLowerCase()]
            .filter((character) => !isCombining(character))
            .join('')
            .split(PYTHON_WHITESPACE)
            .filter((word) => word.length > 0)
            .join(' ');
        const codePoints = [...characters];
        return codePoints.filter((character, index) => !(character === ' ' && isCJK(codePoints[index - 1]) && isCJK(codePoints[index + 1]))).join('');
    }
    /**
     * Normalize input (string or array) into lowercase words (NFKD form).
     *
     * @param input - Mnemonic phrase or word array
     * @returns Normalized word array
     */
    static normalize(input) {
        const arr = typeof input === 'string' ? input.trim().split(/\s+/) : input;
        return arr.map(w => w.normalize('NFKD').toLowerCase());
    }
}
exports.ElectrumV2Mnemonic = ElectrumV2Mnemonic;
//# sourceMappingURL=mnemonic.js.map