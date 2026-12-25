// SPDX-License-Identifier: MIT

import { Mnemonic } from '../mnemonic.js';
import { BIP39Mnemonic } from '../bip39/mnemonic.js';
import { Entropy, SLIP39Entropy, SLIP39_ENTROPY_STRENGTHS } from '../../entropies/index.js';
import {
  MnemonicOptionsInterface, SLIP39MnemonicLanguagesInterface, SLIP39MnemonicWordsInterface
} from '../../interfaces.js';
import { hexToBytes, bytesToHex } from '../../utils.js';
import { BaseError, MnemonicError, EntropyError } from '../../exceptions.js';
import { generateMnemonics, combineMnemonics, Share } from '../../libs/shamir.js';
import { WORDLIST as SLIP39_ENGLISH_WORDLIST } from './wordlists/english.js';

export const SLIP39_MNEMONIC_WORDS: SLIP39MnemonicWordsInterface = {
  TWENTY: 20,
  TWENTY_THREE: 23,
  TWENTY_SEVEN: 27,
  THIRTY: 30,
  THIRTY_THREE: 33,
  FIFTY_NINE: 59
} as const;

export const SLIP39_MNEMONIC_LANGUAGES: SLIP39MnemonicLanguagesInterface = {
  ENGLISH: 'english'
} as const;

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
export class SLIP39Mnemonic extends Mnemonic {

  protected shares: string[];

  static wordsList: number[] = [
    SLIP39_MNEMONIC_WORDS.TWENTY,
    SLIP39_MNEMONIC_WORDS.TWENTY_THREE,
    SLIP39_MNEMONIC_WORDS.TWENTY_SEVEN,
    SLIP39_MNEMONIC_WORDS.THIRTY,
    SLIP39_MNEMONIC_WORDS.THIRTY_THREE,
    SLIP39_MNEMONIC_WORDS.FIFTY_NINE
  ];

  static wordsToEntropyStrength: Record<number, number> = {
    [SLIP39_MNEMONIC_WORDS.TWENTY]: SLIP39_ENTROPY_STRENGTHS.ONE_HUNDRED_TWENTY_EIGHT,
    [SLIP39_MNEMONIC_WORDS.TWENTY_THREE]: SLIP39_ENTROPY_STRENGTHS.ONE_HUNDRED_SIXTY,
    [SLIP39_MNEMONIC_WORDS.TWENTY_SEVEN]: SLIP39_ENTROPY_STRENGTHS.ONE_HUNDRED_NINETY_TWO,
    [SLIP39_MNEMONIC_WORDS.THIRTY]: SLIP39_ENTROPY_STRENGTHS.TWO_HUNDRED_TWENTY_FOUR,
    [SLIP39_MNEMONIC_WORDS.THIRTY_THREE]: SLIP39_ENTROPY_STRENGTHS.TWO_HUNDRED_FIFTY_SIX,
    [SLIP39_MNEMONIC_WORDS.FIFTY_NINE]: SLIP39_ENTROPY_STRENGTHS.FIVE_HUNDRED_TWELVE
  };

  static languages: string[] = Object.values(SLIP39_MNEMONIC_LANGUAGES);

  static wordLists: Record<string, string[]> = {
    [SLIP39_MNEMONIC_LANGUAGES.ENGLISH]: SLIP39_ENGLISH_WORDLIST
  };

  /**
   * Initialize a SLIP39 mnemonic from its shares.
   *
   * @param mnemonic - The shares, one per line (or separated by commas or semicolons), or a list of shares.
   * @param options - `passphrase` used to recover the master secret.
   */
  constructor(mnemonic: string | string[], options: MnemonicOptionsInterface = { }) {
    super(mnemonic, options);
    this.shares = [...this.mnemonic];
    this.words = this.shares[0].split(' ').length;
    this.language = SLIP39_MNEMONIC_LANGUAGES.ENGLISH;
  }

  /**
   * Get the name of the mnemonic class.
   * @returns {string} `'SLIP39'`.
   */
  static getName(): string {
    return 'SLIP39';
  }

  /**
   * Get the shares, one share per line.
   * @returns {string} The shares.
   */
  getMnemonic(): string {
    return this.shares.join('\n');
  }

  /**
   * Get the shares as a list.
   * @returns {string[]} The shares.
   */
  getShares(): string[] {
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
  static fromWords(
    words: number, language: string = SLIP39_MNEMONIC_LANGUAGES.ENGLISH, options: MnemonicOptionsInterface = { }
  ): string {
    if (!this.wordsList.includes(words)) {
      throw new MnemonicError('Invalid mnemonic words number', { expected: this.wordsList, got: words });
    }
    return this.fromEntropy(SLIP39Entropy.generate(this.wordsToEntropyStrength[words]), language, options);
  }

  /**
   * Splits the entropy (master secret) into SLIP39 shares.
   *
   * @param entropy - The master secret as hex, bytes or a `SLIP39Entropy`.
   * @param language - The language, `'english'`.
   * @param options - `groupThreshold`, `groups`, `passphrase`, `extendable`, `iterationExponent` (see `encode`).
   * @returns {string} The shares, one per line.
   */
  static fromEntropy(
    entropy: string | Uint8Array | Entropy, language: string = SLIP39_MNEMONIC_LANGUAGES.ENGLISH,
    options: MnemonicOptionsInterface = { }
  ): string {
    if (typeof entropy === 'string' || entropy instanceof Uint8Array) {
      return this.encode(entropy, language, options);
    } else if (entropy instanceof SLIP39Entropy) {
      return this.encode(entropy.getEntropy(), language, options);
    }
    throw new EntropyError('Invalid entropy instance', {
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
  static parseGroups(groups: SLIP39GroupsType): [number, number][] {
    const list = typeof groups === 'string' ? groups.split(',').filter((group) => group.trim()) : groups;
    const parsed: [number, number][] = [];
    for (const group of list) {
      let threshold: number, count: number;
      if (typeof group === 'string') {
        const match = /^\s*(\d+)\s*\/\s*(\d+)\s*$/.exec(group);
        if (!match) {
          throw new MnemonicError('Invalid SLIP39 group, expected threshold/count like 2/3', { got: group });
        }
        threshold = parseInt(match[1], 10);
        count = parseInt(match[2], 10);
      } else {
        threshold = Number(group[0]);
        count = Number(group[1]);
      }
      if (!(Number.isInteger(threshold) && Number.isInteger(count) && 1 <= threshold && threshold <= count)) {
        throw new MnemonicError('Invalid SLIP39 group threshold', {
          expected: `1 <= threshold <= ${count}`, got: threshold
        });
      }
      parsed.push([threshold, count]);
    }
    if (!parsed.length) {
      throw new MnemonicError('SLIP39 needs at least one group');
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
  static encode(
    entropy: string | Uint8Array, language: string = SLIP39_MNEMONIC_LANGUAGES.ENGLISH,
    options: MnemonicOptionsInterface = { }
  ): string {
    if (!this.isValidLanguage(language)) {
      throw new MnemonicError('Invalid language', { expected: this.languages, got: language });
    }
    let masterSecret: Uint8Array;
    try {
      masterSecret = typeof entropy === 'string' ? hexToBytes(entropy) : entropy;
    } catch (error) {
      throw new EntropyError('Invalid entropy data');
    }
    if (!SLIP39Entropy.isValidBytesStrength(masterSecret.length)) {
      throw new EntropyError('Unsupported entropy strength', {
        expected: SLIP39Entropy.strengths, got: masterSecret.length * 8
      });
    }
    const groups = this.parseGroups(options.groups ?? [[1, 1]]);
    const groupThreshold = options.groupThreshold ?? 1;
    if (!(Number.isInteger(groupThreshold) && 1 <= groupThreshold && groupThreshold <= groups.length)) {
      throw new MnemonicError('Invalid SLIP39 group threshold', {
        expected: `1 <= group threshold <= ${groups.length}`, got: groupThreshold
      });
    }
    let groupShares: string[][];
    try {
      groupShares = generateMnemonics(
        groupThreshold,
        groups,
        masterSecret,
        new TextEncoder().encode(options.passphrase ?? ''),
        options.extendable ?? true,
        options.iterationExponent ?? 1
      );
    } catch (error) {
      throw new MnemonicError(`Unable to create SLIP39 shares: ${(error as Error).message}`);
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
  static decode(mnemonic: string | string[], options: MnemonicOptionsInterface = { }): string {
    const shares = this.select(this.normalize(mnemonic));
    try {
      return bytesToHex(combineMnemonics(shares, new TextEncoder().encode(options.passphrase ?? '')));
    } catch (error) {
      throw new MnemonicError(`Unable to recover SLIP39 shares: ${(error as Error).message}`);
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
  static select(shares: string[]): string[] {
    let parsed: [string, Share][];
    try {
      parsed = shares.map((share) => [share, Share.fromMnemonic(share)]);
    } catch {
      return shares;
    }
    if (!parsed.length || new Set(parsed.map(([, info]) => info.commonParameters())).size !== 1) {
      return shares;
    }
    const groups = new Map<number, [string, Share][]>();
    for (const [share, info] of parsed) {
      if (!groups.has(info.groupIndex)) groups.set(info.groupIndex, []);
      const members = groups.get(info.groupIndex)!;
      const same = members.filter(([, member]) => member.index === info.index).map(([known]) => known);
      if (same.length && same[0] !== share) {  // Same member index, different share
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
    const complete = Array.from(groups.values()).filter(
      (members) => members.length >= members[0][1].memberThreshold
    );
    if (complete.length < groupThreshold) {
      return shares;
    }
    return complete.slice(0, groupThreshold).flatMap(
      (members) => members.slice(0, members[0][1].memberThreshold).map(([share]) => share)
    );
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
  static fromBIP39(mnemonic: string | BIP39Mnemonic, options: MnemonicOptionsInterface = { }): string {
    const words = mnemonic instanceof BIP39Mnemonic ? mnemonic.getMnemonic() : mnemonic;
    if (!BIP39Mnemonic.isValid(words)) {
      throw new MnemonicError('Invalid BIP39 mnemonic words');
    }
    return this.encode(BIP39Mnemonic.decode(words), SLIP39_MNEMONIC_LANGUAGES.ENGLISH, options);
  }

  /**
   * Recovers the BIP39 mnemonic backed up with `fromBIP39`.
   *
   * @param mnemonic - Enough shares, or a `SLIP39Mnemonic`.
   * @param options - `passphrase` used when the shares were made.
   * @param language - The BIP39 language of the recovered words (default `'english'`).
   * @returns {string} The BIP39 mnemonic words.
   */
  static toBIP39(
    mnemonic: string | string[] | SLIP39Mnemonic, options: MnemonicOptionsInterface = { }, language: string = 'english'
  ): string {
    const shares = mnemonic instanceof SLIP39Mnemonic ? mnemonic.getShares() : mnemonic;
    const entropy = this.decode(shares, options);
    try {
      return BIP39Mnemonic.fromEntropy(entropy, language);
    } catch (error) {
      if (error instanceof BaseError || error instanceof Error) {
        throw new MnemonicError('These SLIP39 shares do not hold a BIP39 backup', {
          detail: (error as Error).message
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
  static isValidShare(share: string): boolean {
    try {
      Share.fromMnemonic(share.toLowerCase().trim().split(/\s+/).join(' '));
      return true;
    } catch {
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
  static findLanguage(mnemonic: string[], wordLists?: Record<string, string[]>): [string[], string] {
    return super.findLanguage(mnemonic.flatMap((share) => share.split(' ')), wordLists);
  }

  /**
   * Normalizes the shares: a string with one share per line (or shares separated by
   * commas or semicolons), or a list of shares, each in lower case with single spaces.
   *
   * @param mnemonic - The shares.
   * @returns {string[]} The normalized shares.
   */
  static normalize(mnemonic: string | string[]): string[] {
    const list = typeof mnemonic === 'string' ? mnemonic.split(/[\n\r,;]+/) : mnemonic;
    return list.filter((share) => share.trim()).map((share) => share.toLowerCase().trim().split(/\s+/).join(' '));
  }
}
