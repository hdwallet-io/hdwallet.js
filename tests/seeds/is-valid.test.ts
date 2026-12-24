// SPDX-License-Identifier: MIT

import { Cardano } from '../../src/cryptocurrencies';
import { BIP39Mnemonic, MoneroMnemonic } from '../../src/mnemonics';
import { CardanoSeed, MoneroSeed } from '../../src/seeds';

describe('CardanoSeed.isValid', () => {
  for (const cardanoType of Cardano.TYPES.getCardanoTypes()) {
    it.each([12, 15, 18, 21, 24])(`${cardanoType} with %i words`, (words) => {
      const seed = CardanoSeed.fromMnemonic(
        BIP39Mnemonic.fromWords(words, 'english'), { cardanoType }
      );
      expect(CardanoSeed.isValid(seed, cardanoType)).toBe(true);
      expect(CardanoSeed.isValid(seed + '00', Cardano.TYPES.BYRON_LEDGER)).toBe(false);
      expect(CardanoSeed.isValid(seed.slice(0, -1), cardanoType)).toBe(false);
    });
  }
});

describe('MoneroSeed.isValid', () => {
  it.each([12, 13, 24, 25])('%i words', (words) => {
    const seed = MoneroSeed.fromMnemonic(MoneroMnemonic.fromWords(words, 'english'));
    expect(MoneroSeed.isValid(seed)).toBe(true);
    expect(MoneroSeed.isValid(seed.slice(0, -2))).toBe(false);
    expect(MoneroSeed.isValid('zz' + seed.slice(2))).toBe(false);
  });
});
