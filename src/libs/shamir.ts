// SPDX-License-Identifier: MIT

/**
 * SLIP-0039 Shamir's Secret-Sharing for Mnemonic Codes.
 *
 * A TypeScript port of Trezor's reference implementation, python-shamir-mnemonic 0.3.0
 * (https://github.com/trezor/python-shamir-mnemonic, MIT), which python-hdwallet uses,
 * so both libraries split and recover shares identically.
 */

import { pbkdf2 } from '@noble/hashes/pbkdf2';
import { sha256 } from '@noble/hashes/sha256';
import { hmac } from '@noble/hashes/hmac';
import { randomBytes as nobleRandomBytes } from '@noble/hashes/utils';

import { WORDLIST } from '../mnemonics/slip39/wordlists/english.js';

export const RADIX_BITS = 10;
export const RADIX = 2 ** RADIX_BITS;
export const ID_LENGTH_BITS = 15;
export const EXTENDABLE_FLAG_LENGTH_BITS = 1;
export const ITERATION_EXP_LENGTH_BITS = 4;
export const ID_EXP_LENGTH_WORDS = bitsToWords(ID_LENGTH_BITS + EXTENDABLE_FLAG_LENGTH_BITS + ITERATION_EXP_LENGTH_BITS);
export const MAX_SHARE_COUNT = 16;
export const CHECKSUM_LENGTH_WORDS = 3;
export const DIGEST_LENGTH_BYTES = 4;
export const CUSTOMIZATION_STRING_ORIG = new TextEncoder().encode('shamir');
export const CUSTOMIZATION_STRING_EXTENDABLE = new TextEncoder().encode('shamir_extendable');
export const GROUP_PREFIX_LENGTH_WORDS = ID_EXP_LENGTH_WORDS + 1;
export const METADATA_LENGTH_WORDS = ID_EXP_LENGTH_WORDS + 2 + CHECKSUM_LENGTH_WORDS;
export const MIN_STRENGTH_BITS = 128;
export const MIN_MNEMONIC_LENGTH_WORDS = METADATA_LENGTH_WORDS + bitsToWords(MIN_STRENGTH_BITS);
export const BASE_ITERATION_COUNT = 10000;
export const ROUND_COUNT = 4;
export const SECRET_INDEX = 255;
export const DIGEST_INDEX = 254;

export class ShamirMnemonicError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ShamirMnemonicError';
  }
}

/** Source of random bytes; can be replaced for deterministic tests. */
let RANDOM_BYTES: (length: number) => Uint8Array = (length) => nobleRandomBytes(length);

export function setRandomBytes(source: ((length: number) => Uint8Array) | null): void {
  RANDOM_BYTES = source ?? ((length) => nobleRandomBytes(length));
}

// ---------------------------------------------------------------------------------------
// Utils

function roundBits(n: number, radixBits: number): number {
  return Math.floor((n + radixBits - 1) / radixBits);
}

export function bitsToBytes(n: number): number {
  return roundBits(n, 8);
}

export function bitsToWords(n: number): number {
  return roundBits(n, RADIX_BITS);
}

function intToIndices(value: bigint, length: number, radixBits: number): number[] {
  const mask = (1n << BigInt(radixBits)) - 1n;
  const indices: number[] = [];
  for (let i = length - 1; i >= 0; i--) {
    indices.push(Number((value >> BigInt(i * radixBits)) & mask));
  }
  return indices;
}

function intFromIndices(indices: number[]): bigint {
  let value = 0n;
  for (const index of indices) {
    value = value * BigInt(RADIX) + BigInt(index);
  }
  return value;
}

function bytesToBigInt(bytes: Uint8Array): bigint {
  let value = 0n;
  for (const byte of bytes) {
    value = (value << 8n) | BigInt(byte);
  }
  return value;
}

function bigIntToBytes(value: bigint, length: number): Uint8Array {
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

function concat(...chunks: Uint8Array[]): Uint8Array {
  const out = new Uint8Array(chunks.reduce((total, chunk) => total + chunk.length, 0));
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.length;
  }
  return out;
}

function equalBytes(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

// ---------------------------------------------------------------------------------------
// Word list

const WORD_INDEX_MAP: Map<string, number> = new Map(WORDLIST.map((word, index) => [word, index]));

export function mnemonicFromIndices(indices: number[]): string {
  return indices.map((index) => WORDLIST[index]).join(' ');
}

export function mnemonicToIndices(mnemonic: string): number[] {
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

function polymod(values: number[]): number {
  const GEN = [
    0xE0E040, 0x1C1C080, 0x3838100, 0x7070200, 0xE0E0009,
    0x1C0C2412, 0x38086C24, 0x3090FC48, 0x21B1F890, 0x3F3F120
  ];
  let chk = 1;
  for (const v of values) {
    const b = chk >>> 20;
    chk = (((chk & 0xFFFFF) << 10) ^ v) >>> 0;
    for (let i = 0; i < 10; i++) {
      if ((b >>> i) & 1) chk = (chk ^ GEN[i]) >>> 0;
    }
  }
  return chk;
}

function createChecksum(data: number[], customizationString: Uint8Array): number[] {
  const values = [...customizationString, ...data, ...new Array(CHECKSUM_LENGTH_WORDS).fill(0)];
  const mod = polymod(values) ^ 1;
  const checksum: number[] = [];
  for (let i = CHECKSUM_LENGTH_WORDS - 1; i >= 0; i--) {
    checksum.push((mod >>> (10 * i)) & 1023);
  }
  return checksum;
}

function verifyChecksum(data: number[], customizationString: Uint8Array): boolean {
  return polymod([...customizationString, ...data]) === 1;
}

// ---------------------------------------------------------------------------------------
// Feistel cipher

function xor(a: Uint8Array, b: Uint8Array): Uint8Array {
  const out = new Uint8Array(Math.min(a.length, b.length));
  for (let i = 0; i < out.length; i++) out[i] = a[i] ^ b[i];
  return out;
}

function roundFunction(i: number, passphrase: Uint8Array, e: number, salt: Uint8Array, r: Uint8Array): Uint8Array {
  return pbkdf2(sha256, concat(new Uint8Array([i]), passphrase), concat(salt, r), {
    c: Math.floor((BASE_ITERATION_COUNT << e) / ROUND_COUNT), dkLen: r.length
  });
}

function getSalt(identifier: number, extendable: boolean): Uint8Array {
  if (extendable) return new Uint8Array(0);
  return concat(CUSTOMIZATION_STRING_ORIG, bigIntToBytes(BigInt(identifier), bitsToBytes(ID_LENGTH_BITS)));
}

export function encrypt(
  masterSecret: Uint8Array, passphrase: Uint8Array, iterationExponent: number, identifier: number, extendable: boolean
): Uint8Array {
  if (masterSecret.length % 2 !== 0) {
    throw new RangeError('The length of the master secret in bytes must be an even number.');
  }
  let l: Uint8Array = masterSecret.slice(0, masterSecret.length / 2);
  let r: Uint8Array = masterSecret.slice(masterSecret.length / 2);
  const salt = getSalt(identifier, extendable);
  for (let i = 0; i < ROUND_COUNT; i++) {
    const f = roundFunction(i, passphrase, iterationExponent, salt, r);
    [l, r] = [r, xor(l, f)];
  }
  return concat(r, l);
}

export function decrypt(
  encryptedMasterSecret: Uint8Array, passphrase: Uint8Array, iterationExponent: number, identifier: number, extendable: boolean
): Uint8Array {
  if (encryptedMasterSecret.length % 2 !== 0) {
    throw new RangeError('The length of the encrypted master secret in bytes must be an even number.');
  }
  let l: Uint8Array = encryptedMasterSecret.slice(0, encryptedMasterSecret.length / 2);
  let r: Uint8Array = encryptedMasterSecret.slice(encryptedMasterSecret.length / 2);
  const salt = getSalt(identifier, extendable);
  for (let i = ROUND_COUNT - 1; i >= 0; i--) {
    const f = roundFunction(i, passphrase, iterationExponent, salt, r);
    [l, r] = [r, xor(l, f)];
  }
  return concat(r, l);
}

// ---------------------------------------------------------------------------------------
// Share

function customizationString(extendable: boolean): Uint8Array {
  return extendable ? CUSTOMIZATION_STRING_EXTENDABLE : CUSTOMIZATION_STRING_ORIG;
}

export class Share {
  constructor(
    readonly identifier: number,
    readonly extendable: boolean,
    readonly iterationExponent: number,
    readonly groupIndex: number,
    readonly groupThreshold: number,
    readonly groupCount: number,
    readonly index: number,
    readonly memberThreshold: number,
    readonly value: Uint8Array
  ) { }

  /** Values that uniquely identify a matching set of shares. */
  commonParameters(): string {
    return [this.identifier, this.extendable, this.iterationExponent, this.groupThreshold, this.groupCount].join(':');
  }

  /** Values that uniquely identify shares belonging to the same group. */
  groupParameters(): string {
    return [
      this.identifier, this.extendable, this.iterationExponent, this.groupIndex,
      this.groupThreshold, this.groupCount, this.memberThreshold
    ].join(':');
  }

  /** A key that is equal for equal shares (like Python's frozen dataclass equality). */
  key(): string {
    return `${this.groupParameters()}:${this.index}:${Array.from(this.value).join(',')}`;
  }

  private encodeIdExp(): number[] {
    let idExp = BigInt(this.identifier) << BigInt(ITERATION_EXP_LENGTH_BITS + EXTENDABLE_FLAG_LENGTH_BITS);
    idExp += BigInt(this.extendable ? 1 : 0) << BigInt(ITERATION_EXP_LENGTH_BITS);
    idExp += BigInt(this.iterationExponent);
    return intToIndices(idExp, ID_EXP_LENGTH_WORDS, RADIX_BITS);
  }

  private encodeShareParams(): number[] {
    let val = BigInt(this.groupIndex);
    val = (val << 4n) + BigInt(this.groupThreshold - 1);
    val = (val << 4n) + BigInt(this.groupCount - 1);
    val = (val << 4n) + BigInt(this.index);
    val = (val << 4n) + BigInt(this.memberThreshold - 1);
    return intToIndices(val, 2, RADIX_BITS);
  }

  words(): string[] {
    const valueWordCount = bitsToWords(this.value.length * 8);
    const valueData = intToIndices(bytesToBigInt(this.value), valueWordCount, RADIX_BITS);
    const shareData = [...this.encodeIdExp(), ...this.encodeShareParams(), ...valueData];
    const checksum = createChecksum(shareData, customizationString(this.extendable));
    return [...shareData, ...checksum].map((index) => WORDLIST[index]);
  }

  mnemonic(): string {
    return this.words().join(' ');
  }

  static fromMnemonic(mnemonic: string): Share {
    const mnemonicData = mnemonicToIndices(mnemonic);
    const prefix = () => mnemonic.trim().split(/\s+/).slice(0, ID_EXP_LENGTH_WORDS + 2).join(' ');
    if (mnemonicData.length < MIN_MNEMONIC_LENGTH_WORDS) {
      throw new ShamirMnemonicError(
        `Invalid mnemonic length. The length of each mnemonic must be at least ${MIN_MNEMONIC_LENGTH_WORDS} words.`
      );
    }
    const paddingLength = (RADIX_BITS * (mnemonicData.length - METADATA_LENGTH_WORDS)) % 16;
    if (paddingLength > 8) {
      throw new ShamirMnemonicError('Invalid mnemonic length.');
    }

    const idExp = intFromIndices(mnemonicData.slice(0, ID_EXP_LENGTH_WORDS));
    const identifier = Number(idExp >> BigInt(EXTENDABLE_FLAG_LENGTH_BITS + ITERATION_EXP_LENGTH_BITS));
    const extendable = ((idExp >> BigInt(ITERATION_EXP_LENGTH_BITS)) & 1n) === 1n;
    const iterationExponent = Number(idExp & ((1n << BigInt(ITERATION_EXP_LENGTH_BITS)) - 1n));

    if (!verifyChecksum(mnemonicData, customizationString(extendable))) {
      throw new ShamirMnemonicError(`Invalid mnemonic checksum for "${prefix()} ...".`);
    }

    const shareParams = intToIndices(
      intFromIndices(mnemonicData.slice(ID_EXP_LENGTH_WORDS, ID_EXP_LENGTH_WORDS + 2)), 5, 4
    );
    const [groupIndex, groupThreshold, groupCount, index, memberThreshold] = shareParams;
    if (groupCount < groupThreshold) {
      throw new ShamirMnemonicError(
        `Invalid mnemonic "${prefix()} ...". Group threshold cannot be greater than group count.`
      );
    }

    const valueData = mnemonicData.slice(ID_EXP_LENGTH_WORDS + 2, mnemonicData.length - CHECKSUM_LENGTH_WORDS);
    const valueByteCount = bitsToBytes(RADIX_BITS * valueData.length - paddingLength);
    let value: Uint8Array;
    try {
      value = bigIntToBytes(intFromIndices(valueData), valueByteCount);
    } catch {
      throw new ShamirMnemonicError(`Invalid mnemonic padding for "${prefix()} ...".`);
    }

    return new Share(
      identifier, extendable, iterationExponent, groupIndex,
      groupThreshold + 1, groupCount + 1, index, memberThreshold + 1, value
    );
  }
}

// ---------------------------------------------------------------------------------------
// Shamir

interface RawShare { x: number; data: Uint8Array; }

class ShareGroup {
  shares: Map<string, Share> = new Map();

  get size(): number {
    return this.shares.size;
  }

  values(): Share[] {
    return Array.from(this.shares.values());
  }

  add(share: Share): void {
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

  toRawShares(): RawShare[] {
    return this.values().map((share) => ({ x: share.index, data: share.value }));
  }

  memberThreshold(): number {
    return this.values()[0].memberThreshold;
  }
}

function precomputeExpLog(): [number[], number[]] {
  const exp = new Array(255).fill(0);
  const log = new Array(256).fill(0);
  let poly = 1;
  for (let i = 0; i < 255; i++) {
    exp[i] = poly;
    log[poly] = i;
    poly = (poly << 1) ^ poly;
    if (poly & 0x100) poly ^= 0x11B;
  }
  return [exp, log];
}

const [EXP_TABLE, LOG_TABLE] = precomputeExpLog();

function interpolate(shares: RawShare[], x: number): Uint8Array {
  const xCoordinates = new Set(shares.map((share) => share.x));
  if (xCoordinates.size !== shares.length) {
    throw new ShamirMnemonicError('Invalid set of shares. Share indices must be unique.');
  }
  const lengths = new Set(shares.map((share) => share.data.length));
  if (lengths.size !== 1) {
    throw new ShamirMnemonicError('Invalid set of shares. All share values must have the same length.');
  }
  if (xCoordinates.has(x)) {
    return shares.find((share) => share.x === x)!.data;
  }

  const logProd = shares.reduce((sum, share) => sum + LOG_TABLE[share.x ^ x], 0);
  let result = new Uint8Array(shares[0].data.length);
  for (const share of shares) {
    const logBasisEval = (
      (logProd - LOG_TABLE[share.x ^ x] - shares.reduce((sum, other) => sum + LOG_TABLE[share.x ^ other.x], 0))
      % 255 + 255
    ) % 255;
    result = result.map((intermediate, i) => {
      const shareValue = share.data[i];
      return intermediate ^ (shareValue !== 0 ? EXP_TABLE[(LOG_TABLE[shareValue] + logBasisEval) % 255] : 0);
    });
  }
  return result;
}

function createDigest(randomData: Uint8Array, sharedSecret: Uint8Array): Uint8Array {
  return hmac(sha256, randomData, sharedSecret).slice(0, DIGEST_LENGTH_BYTES);
}

function splitSecret(threshold: number, shareCount: number, sharedSecret: Uint8Array): RawShare[] {
  if (threshold < 1) {
    throw new RangeError('The requested threshold must be a positive integer.');
  }
  if (threshold > shareCount) {
    throw new RangeError('The requested threshold must not exceed the number of shares.');
  }
  if (shareCount > MAX_SHARE_COUNT) {
    throw new RangeError(`The requested number of shares must not exceed ${MAX_SHARE_COUNT}.`);
  }
  if (threshold === 1) {
    return Array.from({ length: shareCount }, (_, i) => ({ x: i, data: sharedSecret }));
  }

  const randomShareCount = threshold - 2;
  const shares: RawShare[] = Array.from(
    { length: randomShareCount }, (_, i) => ({ x: i, data: RANDOM_BYTES(sharedSecret.length) })
  );
  const randomPart = RANDOM_BYTES(sharedSecret.length - DIGEST_LENGTH_BYTES);
  const digest = createDigest(randomPart, sharedSecret);
  const baseShares = [
    ...shares,
    { x: DIGEST_INDEX, data: concat(digest, randomPart) },
    { x: SECRET_INDEX, data: sharedSecret }
  ];
  for (let i = randomShareCount; i < shareCount; i++) {
    shares.push({ x: i, data: interpolate(baseShares, i) });
  }
  return shares;
}

function recoverSecret(threshold: number, shares: RawShare[]): Uint8Array {
  if (threshold === 1) return shares[0].data;
  const sharedSecret = interpolate(shares, SECRET_INDEX);
  const digestShare = interpolate(shares, DIGEST_INDEX);
  const digest = digestShare.slice(0, DIGEST_LENGTH_BYTES);
  const randomPart = digestShare.slice(DIGEST_LENGTH_BYTES);
  if (!equalBytes(digest, createDigest(randomPart, sharedSecret))) {
    throw new ShamirMnemonicError('Invalid digest of the shared secret.');
  }
  return sharedSecret;
}

export function decodeMnemonics(mnemonics: string[]): Map<number, ShareGroup> {
  const commonParams = new Set<string>();
  const groups = new Map<number, ShareGroup>();
  for (const mnemonic of mnemonics) {
    const share = Share.fromMnemonic(mnemonic);
    commonParams.add(share.commonParameters());
    if (!groups.has(share.groupIndex)) groups.set(share.groupIndex, new ShareGroup());
    groups.get(share.groupIndex)!.add(share);
  }
  if (commonParams.size !== 1) {
    throw new ShamirMnemonicError(
      'Invalid set of mnemonics. ' +
      `All mnemonics must begin with the same ${ID_EXP_LENGTH_WORDS} words, ` +
      'must have the same group threshold and the same group count.'
    );
  }
  return groups;
}

function randomIdentifier(): number {
  const bytes = RANDOM_BYTES(bitsToBytes(ID_LENGTH_BITS));
  return Number(bytesToBigInt(bytes) & ((1n << BigInt(ID_LENGTH_BITS)) - 1n));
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
export function generateMnemonics(
  groupThreshold: number,
  groups: [number, number][],
  masterSecret: Uint8Array,
  passphrase: Uint8Array = new Uint8Array(0),
  extendable = true,
  iterationExponent = 1
): string[][] {
  if (!passphrase.every((c) => c >= 32 && c <= 126)) {
    throw new RangeError('The passphrase must contain only printable ASCII characters (code points 32-126).');
  }
  if (masterSecret.length * 8 < MIN_STRENGTH_BITS) {
    throw new RangeError(`The length of the master secret must be at least ${bitsToBytes(MIN_STRENGTH_BITS)} bytes.`);
  }
  if (groupThreshold > groups.length) {
    throw new RangeError('The requested group threshold must not exceed the number of groups.');
  }
  if (groups.some(([memberThreshold, memberCount]) => memberThreshold === 1 && memberCount > 1)) {
    throw new RangeError(
      'Creating multiple member shares with member threshold 1 is not allowed. Use 1-of-1 member sharing instead.'
    );
  }

  const identifier = randomIdentifier();
  const ciphertext = encrypt(masterSecret, passphrase, iterationExponent, identifier, extendable);
  const groupShares = splitSecret(groupThreshold, groups.length, ciphertext);

  return groups.map(([memberThreshold, memberCount], position) => {
    const { x: groupIndex, data: groupSecret } = groupShares[position];
    return splitSecret(memberThreshold, memberCount, groupSecret).map(({ x: memberIndex, data: value }) =>
      new Share(
        identifier, extendable, iterationExponent, groupIndex, groupThreshold,
        groups.length, memberIndex, memberThreshold, value
      ).mnemonic()
    );
  });
}

/**
 * Combine mnemonic shares to recover the master secret.
 *
 * @param mnemonics - Exactly the threshold number of shares of the threshold number of groups.
 * @param passphrase - The passphrase used to encrypt the master secret.
 */
export function combineMnemonics(mnemonics: string[], passphrase: Uint8Array = new Uint8Array(0)): Uint8Array {
  if (!mnemonics.length) {
    throw new ShamirMnemonicError('The list of mnemonics is empty.');
  }
  const groups = decodeMnemonics(mnemonics);
  if (!groups.size) {
    throw new ShamirMnemonicError('The set of shares is empty.');
  }
  const params = groups.values().next().value!.values()[0];
  if (groups.size < params.groupThreshold) {
    throw new ShamirMnemonicError(
      `Insufficient number of mnemonic groups. The required number of groups is ${params.groupThreshold}.`
    );
  }
  if (groups.size !== params.groupThreshold) {
    throw new ShamirMnemonicError(
      `Wrong number of mnemonic groups. Expected ${params.groupThreshold} groups, but ${groups.size} were provided.`
    );
  }
  for (const group of groups.values()) {
    if (group.size !== group.memberThreshold()) {
      const prefix = group.values()[0].words().slice(0, GROUP_PREFIX_LENGTH_WORDS).join(' ');
      throw new ShamirMnemonicError(
        `Wrong number of mnemonics. Expected ${group.memberThreshold()} mnemonics starting with "${prefix} ...", ` +
        `but ${group.size} were provided.`
      );
    }
  }
  const groupShares: RawShare[] = Array.from(groups.entries()).map(([groupIndex, group]) => ({
    x: groupIndex, data: recoverSecret(group.memberThreshold(), group.toRawShares())
  }));
  const ciphertext = recoverSecret(params.groupThreshold, groupShares);
  return decrypt(ciphertext, passphrase, params.iterationExponent, params.identifier, params.extendable);
}
