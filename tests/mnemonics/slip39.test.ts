// SPDX-License-Identifier: MIT

import { MNEMONICS } from '../../src/mnemonics';
import {
  SLIP39Mnemonic, SLIP39_MNEMONIC_WORDS, SLIP39_MNEMONIC_LANGUAGES, BIP39Mnemonic
} from '../../src/mnemonics';
import { SLIP39Entropy } from '../../src/entropies';
import { MnemonicError, EntropyError } from '../../src/exceptions';
import { MnemonicOptionsInterface } from '../../src/interfaces';
import { setRandomBytes } from '../../src/libs/shamir';
import { readFileSync } from 'fs';
import * as path from 'node:path';

// [description, mnemonics, master secret (hex, "" when invalid), BIP32 root xprv] from
// https://github.com/trezor/python-shamir-mnemonic/blob/master/vectors.json
const VECTORS: [string, string[], string, string][] = JSON.parse(
  readFileSync(path.join(__dirname, '../data/json/slip39-vectors.json'), 'utf8')
);

const BIP39_WORDS = 'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about';

// Shares of the master secret ff..ff (2 of 3, passphrase "hdwallet") made with python-hdwallet
const SHARES = [
  'change industry academic acid cowboy duration alpha center kitchen alien mountain educate herd glen elephant shadow craft vegan flip ending',
  'change industry academic agency blessing endless medical evaluate adult building agree home acid squeeze satisfy umbrella beam bedroom should strategy',
  'change industry academic always boundary slow kernel ting airport duration style average depart believe deadline liberty camera preach genuine judicial'
];

describe('SLIP39Mnemonic', () => {

  it('exposes the name, languages and words', () => {
    expect(SLIP39Mnemonic.getName()).toBe('SLIP39');
    expect(MNEMONICS.getMnemonicClass('SLIP39')).toBe(SLIP39Mnemonic);
    expect(SLIP39Mnemonic.isValidLanguage(SLIP39_MNEMONIC_LANGUAGES.ENGLISH)).toBe(true);
    expect(SLIP39Mnemonic.isValidLanguage('french')).toBe(false);
    expect(SLIP39Mnemonic.wordsList).toEqual([20, 23, 27, 30, 33, 59]);
    expect(SLIP39_MNEMONIC_WORDS.FIFTY_NINE).toBe(59);
  });

  it('passes every Trezor test vector', () => {
    expect(VECTORS.length).toBe(45);
    for (const [description, mnemonics, masterSecret] of VECTORS) {
      if (masterSecret) {
        expect([description, SLIP39Mnemonic.decode(mnemonics, { passphrase: 'TREZOR' })])
          .toEqual([description, masterSecret]);
        expect([description, SLIP39Mnemonic.isValid(mnemonics, { passphrase: 'TREZOR' })]).toEqual([description, true]);
      } else {
        expect([description, SLIP39Mnemonic.isValid(mnemonics, { passphrase: 'TREZOR' })]).toEqual([description, false]);
        expect(() => SLIP39Mnemonic.decode(mnemonics, { passphrase: 'TREZOR' })).toThrow(MnemonicError);
      }
    }
  });

  it('recovers the shares made by python-hdwallet', () => {
    for (const chosen of [SHARES.slice(0, 2), SHARES.slice(1), [SHARES[0], SHARES[2]], SHARES]) {
      expect(SLIP39Mnemonic.decode(chosen, { passphrase: 'hdwallet' })).toBe('ff'.repeat(16));
    }
    expect(SLIP39Mnemonic.decode(SHARES.join('\n'), { passphrase: 'hdwallet' })).toBe('ff'.repeat(16));
    // A wrong passphrase recovers another secret
    expect(SLIP39Mnemonic.decode(SHARES.slice(0, 2))).not.toBe('ff'.repeat(16));
    // One share is not enough
    expect(() => SLIP39Mnemonic.decode(SHARES.slice(0, 1))).toThrow(MnemonicError);
  });

  it('makes the same shares as Trezor shamir-mnemonic for the same random bytes', () => {
    // Shares made by Trezor's python-shamir-mnemonic (through python-hdwallet) with a counter as the
    // random source, so the share maths can be compared word for word
    const expected: [string, MnemonicOptionsInterface, string[]][] = [
      ['00'.repeat(16), { groups: '2/3' }, [
        'academic aquatic academic acid browser ending cage busy smear smart fridge prospect mama market pitch vexed slavery obesity impulse python',
        'academic aquatic academic agency desire retreat always repair bolt favorite dynamic ajar deny careful source emperor goat cradle eraser process',
        'academic aquatic academic always airline plastic fluff facility keyboard temple usual hearing rhythm pumps desert cluster squeeze grief smith grill'
      ]],
      ['ff'.repeat(32), { groupThreshold: 2, groups: '2/3,1/1', passphrase: 'hdwallet', extendable: false, iterationExponent: 0 }, [
        'academic aluminum acrobat echo always extend ancient fragment teacher mobile modify thunder year biology mortgage criminal hesitate season unfair vampire friar therapy living very unfair curly lend bike stick scout bulge exceed helpful',
        'academic aluminum acrobat email aide fluff location image chest carpet float spray talent brave garbage lamp example editor fiscal obtain scholar aunt minister enjoy ounce duke born analysis idle library lamp grumpy scene',
        'academic aluminum acrobat entrance acquire level anatomy hearing grasp mailman capital lips reward arcade broken length dance similar leaf center slush rebuild predator voting ancient ancestor quantity cinema crucial luxury intimate sprinkle modern',
        'academic aluminum beard easy again alive party empty become retreat square award ancient safari unknown luxury decent viral says tenant racism welfare garden recover thumb hawk multiple soldier oasis edge spark regret crush'
      ]]
    ];
    try {
      for (const [entropy, options, shares] of expected) {
        let counter = 0;
        setRandomBytes((length) => Uint8Array.from({ length }, () => counter++ & 0xff));
        expect(SLIP39Mnemonic.encode(entropy, 'english', options).split('\n')).toEqual(shares);
        expect(SLIP39Mnemonic.decode(shares, options)).toBe(entropy);
      }
    } finally {
      setRandomBytes(null);
    }
  });

  it.each([
    [128, 20], [160, 23], [192, 27], [224, 30], [256, 33], [512, 59]
  ])('splits a %i-bit secret into %i-word shares', (strength: number, words: number) => {
    const entropy = SLIP39Entropy.generate(strength);
    const mnemonic = SLIP39Mnemonic.fromEntropy(entropy, 'english', {
      groupThreshold: 2, groups: '2/3,3/5,1/1', passphrase: 'secret', extendable: false, iterationExponent: 0
    });
    const shares = mnemonic.split('\n');
    expect(shares.length).toBe(9);
    expect(shares.every((share) => share.split(' ').length === words)).toBe(true);
    expect(SLIP39Mnemonic.decode([shares[8], shares[0], shares[1]], { passphrase: 'secret' })).toBe(entropy);
    expect(SLIP39Mnemonic.decode(mnemonic, { passphrase: 'secret' })).toBe(entropy);

    const random = SLIP39Mnemonic.fromWords(words);
    expect(random.split(' ').length).toBe(words);
    expect(new SLIP39Mnemonic(random).getWords()).toBe(words);
  });

  it('wraps the shares', () => {
    const mnemonic = new SLIP39Mnemonic(`  ${SHARES[0].toUpperCase()} ,\n ${SHARES[1]}  `, { passphrase: 'hdwallet' });
    expect(mnemonic.getName()).toBe('SLIP39');
    expect(mnemonic.getShares()).toEqual(SHARES.slice(0, 2));
    expect(mnemonic.getMnemonic()).toBe(SHARES.slice(0, 2).join('\n'));
    expect(mnemonic.getWords()).toBe(20);
    expect(mnemonic.getLanguage()).toBe('english');
    expect(() => new SLIP39Mnemonic(SHARES[0])).toThrow(MnemonicError);
    expect(() => new SLIP39Mnemonic(BIP39_WORDS)).toThrow(MnemonicError);
  });

  it('parses groups', () => {
    expect(SLIP39Mnemonic.parseGroups('2/3,3/5')).toEqual([[2, 3], [3, 5]]);
    expect(SLIP39Mnemonic.parseGroups([[1, 1], ' 2 / 4 '])).toEqual([[1, 1], [2, 4]]);
    for (const groups of ['', '3/2', '0/1', '2-3', [[2, 1]] as [number, number][]]) {
      expect(() => SLIP39Mnemonic.parseGroups(groups)).toThrow(MnemonicError);
    }
  });

  it('rejects bad input', () => {
    expect(() => SLIP39Mnemonic.encode('00'.repeat(17))).toThrow(EntropyError);
    expect(() => SLIP39Mnemonic.encode('zz')).toThrow(EntropyError);
    expect(() => SLIP39Mnemonic.encode('00'.repeat(16), 'french')).toThrow(MnemonicError);
    expect(() => SLIP39Mnemonic.encode('00'.repeat(16), 'english', { groupThreshold: 2 })).toThrow(MnemonicError);
    expect(() => SLIP39Mnemonic.encode('00'.repeat(16), 'english', { groups: '1/3' })).toThrow(MnemonicError);
    expect(() => SLIP39Mnemonic.encode('00'.repeat(16), 'english', { passphrase: 'ü' })).toThrow(MnemonicError);
    expect(() => SLIP39Mnemonic.fromWords(24)).toThrow(MnemonicError);
  });

  it('checks single shares', () => {
    expect(SLIP39Mnemonic.isValidShare(SHARES[0])).toBe(true);
    expect(SLIP39Mnemonic.isValidShare(`  ${SHARES[0].toUpperCase()}  `)).toBe(true);
    expect(SLIP39Mnemonic.isValidShare(SHARES[0].replace('ending', 'enemy'))).toBe(false);
    expect(SLIP39Mnemonic.isValidShare(BIP39_WORDS)).toBe(false);
  });

  it('backs up a BIP39 mnemonic and recovers the same words', () => {
    const shares = SLIP39Mnemonic.fromBIP39(BIP39_WORDS, { groups: '2/3', passphrase: 'hdwallet' }).split('\n');
    expect(SLIP39Mnemonic.toBIP39([shares[0], shares[2]], { passphrase: 'hdwallet' })).toBe(BIP39_WORDS);
    expect(SLIP39Mnemonic.toBIP39(new SLIP39Mnemonic(shares.slice(1)), { passphrase: 'hdwallet' })).toBe(BIP39_WORDS);
    expect(SLIP39Mnemonic.fromBIP39(new BIP39Mnemonic(BIP39_WORDS)).split(' ').length).toBe(20);
    expect(() => SLIP39Mnemonic.fromBIP39('abandon abandon')).toThrow(MnemonicError);
    // 512-bit secrets are no BIP39 backup
    const big = SLIP39Mnemonic.fromEntropy('11'.repeat(64));
    expect(() => SLIP39Mnemonic.toBIP39(big)).toThrow(MnemonicError);
  });
});
