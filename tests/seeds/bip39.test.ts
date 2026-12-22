// SPDX-License-Identifier: MIT

import { BIP39Seed } from '../../src/seeds';
import { BIP39Mnemonic } from '../../src/mnemonics';
import { BIP32HD } from '../../src/hds';
import { Bitcoin } from '../../src/cryptocurrencies';
import { MnemonicError } from '../../src/exceptions';

const jsonData = require('../data/json/seeds.json');

describe('BIP39Seed.fromMnemonic', () => {
  const allVectors = (jsonData as any).BIP39 as Record<string, Record<string, {
    mnemonic: string;
    'non-passphrase-seed': string;
    passphrases: Record<string, string> | null;
  }>>;

  Object.entries(allVectors).forEach(([wordCount, languages]) => {
    describe(`${wordCount}-word`, () => {

      Object.entries(languages).forEach(([lang, vector]) => {
        const { mnemonic, passphrases, 'non-passphrase-seed': noPassSeed } = vector;

        it(`📜 [${wordCount} words · ${lang}] generates correct seed without passphrase`, () => {
          expect(BIP39Seed.fromMnemonic(mnemonic)).toBe(noPassSeed);
        });

        if (passphrases) {
          Object.entries(passphrases).forEach(([pw, expectedSeed]) => {
            it(`🔑 [${wordCount} words · ${lang}] with passphrase '${pw}'`, () => {
              expect(
                BIP39Seed.fromMnemonic(mnemonic, { passphrase: pw })
              ).toBe(expectedSeed);
            });
          });
        }
      });

    });
  });

  it('throws on invalid mnemonic', () => {
    expect(() => BIP39Seed.fromMnemonic('foo bar baz')).toThrow(MnemonicError);
  });
});

describe('BIP39Seed normalization', () => {

  it('matches the Japanese vector, with words separated by U+3000', () => {
    // vector 0 of test_JP_BIP39.json (linked from BIP39)
    const mnemonic = [...Array(11).fill('あいこくしん'), 'あおぞら'].join('　');
    const seed = BIP39Seed.fromMnemonic(mnemonic, { passphrase: '㍍ガバヴァぱばぐゞちぢ十人十色' });
    expect(seed).toBe(
      'a262d6fb6122ecf45be09c50492b31f92e9beb7d9a845987a02cefda57a15f9c' +
      '467a17872029a9e92299b5cbdf306e3a0ee620245cbd508959b6cb7ca637bd55'
    );
    expect(new BIP32HD({ ecc: Bitcoin.ECC }).fromSeed(seed).getRootXPrivateKey()).toBe(
      'xprv9s21ZrQH143K258jAiWPAM6JYT9hLA91MV3AZUKfxmLZJCjCHeSjBvMbDy8C1mJ2FL5ytExyS97FAe6pQ6SD5Jt9SwHaLorA8i5Eojokfo1'
    );
  });

  it('gives the same seed for the same words', () => {
    // composed accents, as most keyboards type them, must give the seed of the NFKD words
    const french = 'implorer visage sonnette voyage véloce pourpre volaille tribunal implorer visage sonnette voyelle';
    expect(BIP39Seed.fromMnemonic(french)).toBe(BIP39Seed.fromMnemonic(new BIP39Mnemonic(french)));

    const english = 'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about';
    const seed = BIP39Seed.fromMnemonic(english, { passphrase: 'TREZOR' });
    expect(seed.startsWith('c55257c360c07c72')).toBe(true);
    expect(BIP39Seed.fromMnemonic('  ' + english.toUpperCase().replace(/ /g, '  '), { passphrase: 'TREZOR' })).toBe(seed);
  });

  it('throws on an invalid checksum', () => {
    expect(() => BIP39Seed.fromMnemonic(Array(12).fill('あいこくしん').join('　'))).toThrow('Invalid BIP39 mnemonic words');
  });
});
