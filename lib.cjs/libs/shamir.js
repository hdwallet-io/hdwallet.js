"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.Share = exports.ShamirMnemonicError = exports.DIGEST_INDEX = exports.SECRET_INDEX = exports.ROUND_COUNT = exports.BASE_ITERATION_COUNT = exports.MIN_MNEMONIC_LENGTH_WORDS = exports.MIN_STRENGTH_BITS = exports.METADATA_LENGTH_WORDS = exports.GROUP_PREFIX_LENGTH_WORDS = exports.CUSTOMIZATION_STRING_EXTENDABLE = exports.CUSTOMIZATION_STRING_ORIG = exports.DIGEST_LENGTH_BYTES = exports.CHECKSUM_LENGTH_WORDS = exports.MAX_SHARE_COUNT = exports.ID_EXP_LENGTH_WORDS = exports.ITERATION_EXP_LENGTH_BITS = exports.EXTENDABLE_FLAG_LENGTH_BITS = exports.ID_LENGTH_BITS = exports.RADIX = exports.RADIX_BITS = void 0;
exports.setRandomBytes = setRandomBytes;
exports.bitsToBytes = bitsToBytes;
exports.bitsToWords = bitsToWords;
exports.mnemonicFromIndices = mnemonicFromIndices;
exports.mnemonicToIndices = mnemonicToIndices;
exports.encrypt = encrypt;
exports.decrypt = decrypt;
exports.decodeMnemonics = decodeMnemonics;
exports.generateMnemonics = generateMnemonics;
exports.combineMnemonics = combineMnemonics;
/**
 * SLIP-0039 Shamir's Secret-Sharing for Mnemonic Codes.
 *
 * A TypeScript port of Trezor's reference implementation, python-shamir-mnemonic 0.3.0
 * (https://github.com/trezor/python-shamir-mnemonic, MIT), which python-hdwallet uses,
 * so both libraries split and recover shares identically.
 */
const pbkdf2_1 = require("@noble/hashes/pbkdf2");
const sha256_1 = require("@noble/hashes/sha256");
const hmac_1 = require("@noble/hashes/hmac");
const utils_1 = require("@noble/hashes/utils");
const english_js_1 = require("../mnemonics/slip39/wordlists/english.js");
exports.RADIX_BITS = 10;
exports.RADIX = 2 ** exports.RADIX_BITS;
exports.ID_LENGTH_BITS = 15;
exports.EXTENDABLE_FLAG_LENGTH_BITS = 1;
exports.ITERATION_EXP_LENGTH_BITS = 4;
exports.ID_EXP_LENGTH_WORDS = bitsToWords(exports.ID_LENGTH_BITS + exports.EXTENDABLE_FLAG_LENGTH_BITS + exports.ITERATION_EXP_LENGTH_BITS);
exports.MAX_SHARE_COUNT = 16;
exports.CHECKSUM_LENGTH_WORDS = 3;
exports.DIGEST_LENGTH_BYTES = 4;
exports.CUSTOMIZATION_STRING_ORIG = new TextEncoder().encode('shamir');
exports.CUSTOMIZATION_STRING_EXTENDABLE = new TextEncoder().encode('shamir_extendable');
exports.GROUP_PREFIX_LENGTH_WORDS = exports.ID_EXP_LENGTH_WORDS + 1;
exports.METADATA_LENGTH_WORDS = exports.ID_EXP_LENGTH_WORDS + 2 + exports.CHECKSUM_LENGTH_WORDS;
exports.MIN_STRENGTH_BITS = 128;
exports.MIN_MNEMONIC_LENGTH_WORDS = exports.METADATA_LENGTH_WORDS + bitsToWords(exports.MIN_STRENGTH_BITS);
exports.BASE_ITERATION_COUNT = 10000;
exports.ROUND_COUNT = 4;
exports.SECRET_INDEX = 255;
exports.DIGEST_INDEX = 254;
class ShamirMnemonicError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ShamirMnemonicError';
    }
}
exports.ShamirMnemonicError = ShamirMnemonicError;
/** Source of random bytes; can be replaced for deterministic tests. */
let RANDOM_BYTES = (length) => (0, utils_1.randomBytes)(length);
function setRandomBytes(source) {
    RANDOM_BYTES = source ?? ((length) => (0, utils_1.randomBytes)(length));
}
// ---------------------------------------------------------------------------------------
// Utils
function roundBits(n, radixBits) {
    return Math.floor((n + radixBits - 1) / radixBits);
}
function bitsToBytes(n) {
    return roundBits(n, 8);
}
function bitsToWords(n) {
    return roundBits(n, exports.RADIX_BITS);
}
function intToIndices(value, length, radixBits) {
    const mask = (1n << BigInt(radixBits)) - 1n;
    const indices = [];
    for (let i = length - 1; i >= 0; i--) {
        indices.push(Number((value >> BigInt(i * radixBits)) & mask));
    }
    return indices;
}
function intFromIndices(indices) {
    let value = 0n;
    for (const index of indices) {
        value = value * BigInt(exports.RADIX) + BigInt(index);
    }
    return value;
}
function bytesToBigInt(bytes) {
    let value = 0n;
    for (const byte of bytes) {
        value = (value << 8n) | BigInt(byte);
    }
    return value;
}
function bigIntToBytes(value, length) {
    if (value >> BigInt(length * 8) !== 0n) {
        throw new RangeError('int too big to convert');
    }
    const bytes = new Uint8Array(length);
    for (let i = length - 1; i >= 0; i--) {
        bytes[i] = Number(value & 0xffn);
        value >>= 8n;
    }
    return bytes;
}
function concat(...chunks) {
    const out = new Uint8Array(chunks.reduce((total, chunk) => total + chunk.length, 0));
    let offset = 0;
    for (const chunk of chunks) {
        out.set(chunk, offset);
        offset += chunk.length;
    }
    return out;
}
function equalBytes(a, b) {
    if (a.length !== b.length)
        return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++)
        diff |= a[i] ^ b[i];
    return diff === 0;
}
// ---------------------------------------------------------------------------------------
// Word list
const WORD_INDEX_MAP = new Map(english_js_1.WORDLIST.map((word, index) => [word, index]));
function mnemonicFromIndices(indices) {
    return indices.map((index) => english_js_1.WORDLIST[index]).join(' ');
}
function mnemonicToIndices(mnemonic) {
    return mnemonic.trim().split(/\s+/).filter((word) => word.length > 0).map((word) => {
        const index = WORD_INDEX_MAP.get(word.toLowerCase());
        if (index === undefined) {
            throw new ShamirMnemonicError(`Invalid mnemonic word '${word}'.`);
        }
        return index;
    });
}
// ---------------------------------------------------------------------------------------
// RS1024 checksum
function polymod(values) {
    const GEN = [
        0xE0E040, 0x1C1C080, 0x3838100, 0x7070200, 0xE0E0009,
        0x1C0C2412, 0x38086C24, 0x3090FC48, 0x21B1F890, 0x3F3F120
    ];
    let chk = 1;
    for (const v of values) {
        const b = chk >>> 20;
        chk = (((chk & 0xFFFFF) << 10) ^ v) >>> 0;
        for (let i = 0; i < 10; i++) {
            if ((b >>> i) & 1)
                chk = (chk ^ GEN[i]) >>> 0;
        }
    }
    return chk;
}
function createChecksum(data, customizationString) {
    const values = [...customizationString, ...data, ...new Array(exports.CHECKSUM_LENGTH_WORDS).fill(0)];
    const mod = polymod(values) ^ 1;
    const checksum = [];
    for (let i = exports.CHECKSUM_LENGTH_WORDS - 1; i >= 0; i--) {
        checksum.push((mod >>> (10 * i)) & 1023);
    }
    return checksum;
}
function verifyChecksum(data, customizationString) {
    return polymod([...customizationString, ...data]) === 1;
}
// ---------------------------------------------------------------------------------------
// Feistel cipher
function xor(a, b) {
    const out = new Uint8Array(Math.min(a.length, b.length));
    for (let i = 0; i < out.length; i++)
        out[i] = a[i] ^ b[i];
    return out;
}
function roundFunction(i, passphrase, e, salt, r) {
    return (0, pbkdf2_1.pbkdf2)(sha256_1.sha256, concat(new Uint8Array([i]), passphrase), concat(salt, r), {
        c: Math.floor((exports.BASE_ITERATION_COUNT << e) / exports.ROUND_COUNT), dkLen: r.length
    });
}
function getSalt(identifier, extendable) {
    if (extendable)
        return new Uint8Array(0);
    return concat(exports.CUSTOMIZATION_STRING_ORIG, bigIntToBytes(BigInt(identifier), bitsToBytes(exports.ID_LENGTH_BITS)));
}
function encrypt(masterSecret, passphrase, iterationExponent, identifier, extendable) {
    if (masterSecret.length % 2 !== 0) {
        throw new RangeError('The length of the master secret in bytes must be an even number.');
    }
    let l = masterSecret.slice(0, masterSecret.length / 2);
    let r = masterSecret.slice(masterSecret.length / 2);
    const salt = getSalt(identifier, extendable);
    for (let i = 0; i < exports.ROUND_COUNT; i++) {
        const f = roundFunction(i, passphrase, iterationExponent, salt, r);
        [l, r] = [r, xor(l, f)];
    }
    return concat(r, l);
}
function decrypt(encryptedMasterSecret, passphrase, iterationExponent, identifier, extendable) {
    if (encryptedMasterSecret.length % 2 !== 0) {
        throw new RangeError('The length of the encrypted master secret in bytes must be an even number.');
    }
    let l = encryptedMasterSecret.slice(0, encryptedMasterSecret.length / 2);
    let r = encryptedMasterSecret.slice(encryptedMasterSecret.length / 2);
    const salt = getSalt(identifier, extendable);
    for (let i = exports.ROUND_COUNT - 1; i >= 0; i--) {
        const f = roundFunction(i, passphrase, iterationExponent, salt, r);
        [l, r] = [r, xor(l, f)];
    }
    return concat(r, l);
}
// ---------------------------------------------------------------------------------------
// Share
function customizationString(extendable) {
    return extendable ? exports.CUSTOMIZATION_STRING_EXTENDABLE : exports.CUSTOMIZATION_STRING_ORIG;
}
class Share {
    identifier;
    extendable;
    iterationExponent;
    groupIndex;
    groupThreshold;
    groupCount;
    index;
    memberThreshold;
    value;
    constructor(identifier, extendable, iterationExponent, groupIndex, groupThreshold, groupCount, index, memberThreshold, value) {
        this.identifier = identifier;
        this.extendable = extendable;
        this.iterationExponent = iterationExponent;
        this.groupIndex = groupIndex;
        this.groupThreshold = groupThreshold;
        this.groupCount = groupCount;
        this.index = index;
        this.memberThreshold = memberThreshold;
        this.value = value;
    }
    /** Values that uniquely identify a matching set of shares. */
    commonParameters() {
        return [this.identifier, this.extendable, this.iterationExponent, this.groupThreshold, this.groupCount].join(':');
    }
    /** Values that uniquely identify shares belonging to the same group. */
    groupParameters() {
        return [
            this.identifier, this.extendable, this.iterationExponent, this.groupIndex,
            this.groupThreshold, this.groupCount, this.memberThreshold
        ].join(':');
    }
    /** A key that is equal for equal shares (like Python's frozen dataclass equality). */
    key() {
        return `${this.groupParameters()}:${this.index}:${Array.from(this.value).join(',')}`;
    }
    encodeIdExp() {
        let idExp = BigInt(this.identifier) << BigInt(exports.ITERATION_EXP_LENGTH_BITS + exports.EXTENDABLE_FLAG_LENGTH_BITS);
        idExp += BigInt(this.extendable ? 1 : 0) << BigInt(exports.ITERATION_EXP_LENGTH_BITS);
        idExp += BigInt(this.iterationExponent);
        return intToIndices(idExp, exports.ID_EXP_LENGTH_WORDS, exports.RADIX_BITS);
    }
    encodeShareParams() {
        let val = BigInt(this.groupIndex);
        val = (val << 4n) + BigInt(this.groupThreshold - 1);
        val = (val << 4n) + BigInt(this.groupCount - 1);
        val = (val << 4n) + BigInt(this.index);
        val = (val << 4n) + BigInt(this.memberThreshold - 1);
        return intToIndices(val, 2, exports.RADIX_BITS);
    }
    words() {
        const valueWordCount = bitsToWords(this.value.length * 8);
        const valueData = intToIndices(bytesToBigInt(this.value), valueWordCount, exports.RADIX_BITS);
        const shareData = [...this.encodeIdExp(), ...this.encodeShareParams(), ...valueData];
        const checksum = createChecksum(shareData, customizationString(this.extendable));
        return [...shareData, ...checksum].map((index) => english_js_1.WORDLIST[index]);
    }
    mnemonic() {
        return this.words().join(' ');
    }
    static fromMnemonic(mnemonic) {
        const mnemonicData = mnemonicToIndices(mnemonic);
        const prefix = () => mnemonic.trim().split(/\s+/).slice(0, exports.ID_EXP_LENGTH_WORDS + 2).join(' ');
        if (mnemonicData.length < exports.MIN_MNEMONIC_LENGTH_WORDS) {
            throw new ShamirMnemonicError(`Invalid mnemonic length. The length of each mnemonic must be at least ${exports.MIN_MNEMONIC_LENGTH_WORDS} words.`);
        }
        const paddingLength = (exports.RADIX_BITS * (mnemonicData.length - exports.METADATA_LENGTH_WORDS)) % 16;
        if (paddingLength > 8) {
            throw new ShamirMnemonicError('Invalid mnemonic length.');
        }
        const idExp = intFromIndices(mnemonicData.slice(0, exports.ID_EXP_LENGTH_WORDS));
        const identifier = Number(idExp >> BigInt(exports.EXTENDABLE_FLAG_LENGTH_BITS + exports.ITERATION_EXP_LENGTH_BITS));
        const extendable = ((idExp >> BigInt(exports.ITERATION_EXP_LENGTH_BITS)) & 1n) === 1n;
        const iterationExponent = Number(idExp & ((1n << BigInt(exports.ITERATION_EXP_LENGTH_BITS)) - 1n));
        if (!verifyChecksum(mnemonicData, customizationString(extendable))) {
            throw new ShamirMnemonicError(`Invalid mnemonic checksum for "${prefix()} ...".`);
        }
        const shareParams = intToIndices(intFromIndices(mnemonicData.slice(exports.ID_EXP_LENGTH_WORDS, exports.ID_EXP_LENGTH_WORDS + 2)), 5, 4);
        const [groupIndex, groupThreshold, groupCount, index, memberThreshold] = shareParams;
        if (groupCount < groupThreshold) {
            throw new ShamirMnemonicError(`Invalid mnemonic "${prefix()} ...". Group threshold cannot be greater than group count.`);
        }
        const valueData = mnemonicData.slice(exports.ID_EXP_LENGTH_WORDS + 2, mnemonicData.length - exports.CHECKSUM_LENGTH_WORDS);
        const valueByteCount = bitsToBytes(exports.RADIX_BITS * valueData.length - paddingLength);
        let value;
        try {
            value = bigIntToBytes(intFromIndices(valueData), valueByteCount);
        }
        catch {
            throw new ShamirMnemonicError(`Invalid mnemonic padding for "${prefix()} ...".`);
        }
        return new Share(identifier, extendable, iterationExponent, groupIndex, groupThreshold + 1, groupCount + 1, index, memberThreshold + 1, value);
    }
}
exports.Share = Share;
class ShareGroup {
    shares = new Map();
    get size() {
        return this.shares.size;
    }
    values() {
        return Array.from(this.shares.values());
    }
    add(share) {
        const first = this.values()[0];
        if (first && first.groupParameters() !== share.groupParameters()) {
            const names = [
                'identifier', 'extendable', 'iteration_exponent', 'group_index',
                'group_threshold', 'group_count', 'member_threshold'
            ];
            const a = first.groupParameters().split(':');
            const b = share.groupParameters().split(':');
            const mismatch = names[a.findIndex((value, i) => value !== b[i])];
            throw new ShamirMnemonicError(`Invalid set of mnemonics. The ${mismatch} parameters don't match.`);
        }
        this.shares.set(share.key(), share);
    }
    toRawShares() {
        return this.values().map((share) => ({ x: share.index, data: share.value }));
    }
    memberThreshold() {
        return this.values()[0].memberThreshold;
    }
}
function precomputeExpLog() {
    const exp = new Array(255).fill(0);
    const log = new Array(256).fill(0);
    let poly = 1;
    for (let i = 0; i < 255; i++) {
        exp[i] = poly;
        log[poly] = i;
        poly = (poly << 1) ^ poly;
        if (poly & 0x100)
            poly ^= 0x11B;
    }
    return [exp, log];
}
const [EXP_TABLE, LOG_TABLE] = precomputeExpLog();
function interpolate(shares, x) {
    const xCoordinates = new Set(shares.map((share) => share.x));
    if (xCoordinates.size !== shares.length) {
        throw new ShamirMnemonicError('Invalid set of shares. Share indices must be unique.');
    }
    const lengths = new Set(shares.map((share) => share.data.length));
    if (lengths.size !== 1) {
        throw new ShamirMnemonicError('Invalid set of shares. All share values must have the same length.');
    }
    if (xCoordinates.has(x)) {
        return shares.find((share) => share.x === x).data;
    }
    const logProd = shares.reduce((sum, share) => sum + LOG_TABLE[share.x ^ x], 0);
    let result = new Uint8Array(shares[0].data.length);
    for (const share of shares) {
        const logBasisEval = ((logProd - LOG_TABLE[share.x ^ x] - shares.reduce((sum, other) => sum + LOG_TABLE[share.x ^ other.x], 0))
            % 255 + 255) % 255;
        result = result.map((intermediate, i) => {
            const shareValue = share.data[i];
            return intermediate ^ (shareValue !== 0 ? EXP_TABLE[(LOG_TABLE[shareValue] + logBasisEval) % 255] : 0);
        });
    }
    return result;
}
function createDigest(randomData, sharedSecret) {
    return (0, hmac_1.hmac)(sha256_1.sha256, randomData, sharedSecret).slice(0, exports.DIGEST_LENGTH_BYTES);
}
function splitSecret(threshold, shareCount, sharedSecret) {
    if (threshold < 1) {
        throw new RangeError('The requested threshold must be a positive integer.');
    }
    if (threshold > shareCount) {
        throw new RangeError('The requested threshold must not exceed the number of shares.');
    }
    if (shareCount > exports.MAX_SHARE_COUNT) {
        throw new RangeError(`The requested number of shares must not exceed ${exports.MAX_SHARE_COUNT}.`);
    }
    if (threshold === 1) {
        return Array.from({ length: shareCount }, (_, i) => ({ x: i, data: sharedSecret }));
    }
    const randomShareCount = threshold - 2;
    const shares = Array.from({ length: randomShareCount }, (_, i) => ({ x: i, data: RANDOM_BYTES(sharedSecret.length) }));
    const randomPart = RANDOM_BYTES(sharedSecret.length - exports.DIGEST_LENGTH_BYTES);
    const digest = createDigest(randomPart, sharedSecret);
    const baseShares = [
        ...shares,
        { x: exports.DIGEST_INDEX, data: concat(digest, randomPart) },
        { x: exports.SECRET_INDEX, data: sharedSecret }
    ];
    for (let i = randomShareCount; i < shareCount; i++) {
        shares.push({ x: i, data: interpolate(baseShares, i) });
    }
    return shares;
}
function recoverSecret(threshold, shares) {
    if (threshold === 1)
        return shares[0].data;
    const sharedSecret = interpolate(shares, exports.SECRET_INDEX);
    const digestShare = interpolate(shares, exports.DIGEST_INDEX);
    const digest = digestShare.slice(0, exports.DIGEST_LENGTH_BYTES);
    const randomPart = digestShare.slice(exports.DIGEST_LENGTH_BYTES);
    if (!equalBytes(digest, createDigest(randomPart, sharedSecret))) {
        throw new ShamirMnemonicError('Invalid digest of the shared secret.');
    }
    return sharedSecret;
}
function decodeMnemonics(mnemonics) {
    const commonParams = new Set();
    const groups = new Map();
    for (const mnemonic of mnemonics) {
        const share = Share.fromMnemonic(mnemonic);
        commonParams.add(share.commonParameters());
        if (!groups.has(share.groupIndex))
            groups.set(share.groupIndex, new ShareGroup());
        groups.get(share.groupIndex).add(share);
    }
    if (commonParams.size !== 1) {
        throw new ShamirMnemonicError('Invalid set of mnemonics. ' +
            `All mnemonics must begin with the same ${exports.ID_EXP_LENGTH_WORDS} words, ` +
            'must have the same group threshold and the same group count.');
    }
    return groups;
}
function randomIdentifier() {
    const bytes = RANDOM_BYTES(bitsToBytes(exports.ID_LENGTH_BITS));
    return Number(bytesToBigInt(bytes) & ((1n << BigInt(exports.ID_LENGTH_BITS)) - 1n));
}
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
function generateMnemonics(groupThreshold, groups, masterSecret, passphrase = new Uint8Array(0), extendable = true, iterationExponent = 1) {
    if (!passphrase.every((c) => c >= 32 && c <= 126)) {
        throw new RangeError('The passphrase must contain only printable ASCII characters (code points 32-126).');
    }
    if (masterSecret.length * 8 < exports.MIN_STRENGTH_BITS) {
        throw new RangeError(`The length of the master secret must be at least ${bitsToBytes(exports.MIN_STRENGTH_BITS)} bytes.`);
    }
    if (groupThreshold > groups.length) {
        throw new RangeError('The requested group threshold must not exceed the number of groups.');
    }
    if (groups.some(([memberThreshold, memberCount]) => memberThreshold === 1 && memberCount > 1)) {
        throw new RangeError('Creating multiple member shares with member threshold 1 is not allowed. Use 1-of-1 member sharing instead.');
    }
    const identifier = randomIdentifier();
    const ciphertext = encrypt(masterSecret, passphrase, iterationExponent, identifier, extendable);
    const groupShares = splitSecret(groupThreshold, groups.length, ciphertext);
    return groups.map(([memberThreshold, memberCount], position) => {
        const { x: groupIndex, data: groupSecret } = groupShares[position];
        return splitSecret(memberThreshold, memberCount, groupSecret).map(({ x: memberIndex, data: value }) => new Share(identifier, extendable, iterationExponent, groupIndex, groupThreshold, groups.length, memberIndex, memberThreshold, value).mnemonic());
    });
}
/**
 * Combine mnemonic shares to recover the master secret.
 *
 * @param mnemonics - Exactly the threshold number of shares of the threshold number of groups.
 * @param passphrase - The passphrase used to encrypt the master secret.
 */
function combineMnemonics(mnemonics, passphrase = new Uint8Array(0)) {
    if (!mnemonics.length) {
        throw new ShamirMnemonicError('The list of mnemonics is empty.');
    }
    const groups = decodeMnemonics(mnemonics);
    if (!groups.size) {
        throw new ShamirMnemonicError('The set of shares is empty.');
    }
    const params = groups.values().next().value.values()[0];
    if (groups.size < params.groupThreshold) {
        throw new ShamirMnemonicError(`Insufficient number of mnemonic groups. The required number of groups is ${params.groupThreshold}.`);
    }
    if (groups.size !== params.groupThreshold) {
        throw new ShamirMnemonicError(`Wrong number of mnemonic groups. Expected ${params.groupThreshold} groups, but ${groups.size} were provided.`);
    }
    for (const group of groups.values()) {
        if (group.size !== group.memberThreshold()) {
            const prefix = group.values()[0].words().slice(0, exports.GROUP_PREFIX_LENGTH_WORDS).join(' ');
            throw new ShamirMnemonicError(`Wrong number of mnemonics. Expected ${group.memberThreshold()} mnemonics starting with "${prefix} ...", ` +
                `but ${group.size} were provided.`);
        }
    }
    const groupShares = Array.from(groups.entries()).map(([groupIndex, group]) => ({
        x: groupIndex, data: recoverSecret(group.memberThreshold(), group.toRawShares())
    }));
    const ciphertext = recoverSecret(params.groupThreshold, groupShares);
    return decrypt(ciphertext, passphrase, params.iterationExponent, params.identifier, params.extendable);
}
//# sourceMappingURL=shamir.js.map