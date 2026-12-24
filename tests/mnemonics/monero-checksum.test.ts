// SPDX-License-Identifier: MIT

import { MoneroMnemonic } from '../../src/mnemonics';

const ENTROPY = '2274b3f925efd9c03a8d66494582ce0f1ab96e3aebfce1014e3bdddeeb7510c1';

// Expected words computed with the word lists, prefix lengths and algorithm of
// https://github.com/monero-project/monero/tree/master/src/mnemonics
describe('MoneroMnemonic checksum word', () => {
  it.each([
    ['chinese-simplified', '制'],
    ['dutch', 'lieten'],
    ['english', 'lodge'],
    ['french', 'moral'],
    ['german', 'Brett'],
    ['italian', 'adottare'],
    ['japanese', 'いせき'],
    ['portuguese', 'jaqueta'],
    ['russian', 'ожог'],
    ['spanish', 'rifa']
  ])('%s', (language, checksumWord) => {
    const mnemonic = MoneroMnemonic.fromEntropy(ENTROPY, language, { checksum: true });
    const words = mnemonic.split(' ');
    expect(words[words.length - 1]).toBe(MoneroMnemonic.normalize(checksumWord)[0]);
    expect(MoneroMnemonic.decode(mnemonic)).toBe(ENTROPY);
  });

  it('German word list has the full words ending in "u"', () => {
    const wordsList = MoneroMnemonic.getWordsListByLanguage('german');
    expect(new Set(wordsList).size).toBe(1626);
    for (const word of [
      'Anbau', 'Dammbau', 'Efeu', 'Erzbau', 'Flachbau', 'Gebräu', 'Känguru', 'Kanu',
      'Mauerbau', 'Nestbau', 'Neubau', 'Pfau', 'Satzbau', 'Tagebau', 'Umbau'
    ]) {
      expect(wordsList).toContain(word);
    }
  });
});
