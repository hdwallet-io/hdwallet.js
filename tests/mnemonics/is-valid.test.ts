// SPDX-License-Identifier: MIT

import { MnemonicError } from '../../src/exceptions';
import {
  Mnemonic, AlgorandMnemonic, ElectrumV1Mnemonic, MoneroMnemonic
} from '../../src/mnemonics';

type MnemonicClass = typeof AlgorandMnemonic | typeof ElectrumV1Mnemonic | typeof MoneroMnemonic;

describe('Mnemonic.isValid', () => {
  it.each([
    ['Algorand-25', AlgorandMnemonic, 25],
    ['Monero-13', MoneroMnemonic, 13],
    ['Monero-25', MoneroMnemonic, 25]
  ] as [string, MnemonicClass, number][])('%s: wrong checksum word', (_, mnemonicClass, words) => {
    const mnemonic = mnemonicClass.fromWords(words, 'english').split(' ');
    expect(mnemonicClass.isValid(mnemonic)).toBe(true);

    // Replace the checksum word by another word of the list
    const wordsList = mnemonicClass.getWordsListByLanguage('english');
    mnemonic[mnemonic.length - 1] = wordsList.find(word => !mnemonic.includes(word))!;
    expect(mnemonicClass.isValid(mnemonic)).toBe(false);
    expect(() => new (mnemonicClass as unknown as new (m: string[]) => Mnemonic)(mnemonic))
      .toThrow(new MnemonicError('Invalid mnemonic words'));
  });

  it.each([
    ['Electrum-V1', ElectrumV1Mnemonic],
    ['Monero', MoneroMnemonic]
  ] as [string, MnemonicClass][])('%s: words out of range', (_, mnemonicClass) => {
    // Three words can encode 1626 ** 3 values, more than the 2 ** 32 values of a four byte chunk
    const wordsList = mnemonicClass.getWordsListByLanguage('english');
    const n = wordsList.length;
    const mnemonic = Array(4).fill([wordsList[n - 1], wordsList[n - 2], wordsList[n - 3]]).flat();
    expect(mnemonicClass.isValid(mnemonic)).toBe(false);
    expect(() => new (mnemonicClass as unknown as new (m: string[]) => Mnemonic)(mnemonic))
      .toThrow(new MnemonicError('Invalid mnemonic words'));
  });
});
