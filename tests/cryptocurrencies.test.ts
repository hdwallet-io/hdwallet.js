// SPDX-License-Identifier: MIT

import { HDWallet } from '../src/hdwallet';
import { CRYPTOCURRENCIES } from '../src/cryptocurrencies';
import { BIP39Entropy } from '../src/entropies';

// Outputs of python-hdwallet v3.7.0 for every cryptocurrency, from the all zeros BIP39 entropy on the default
// HD, network and path (Monero & Cardano have no single default address and are covered by their own tests),
// see tests/data/json/cryptocurrencies.json
const cases = require('./data/json/cryptocurrencies.json') as Record<string, {
  symbol: string; ['coin-type']: number; ['default-path']: string; path: string; address: string;
  ['dump-addresses']?: Record<string, string>;
}>;
const ENTROPY = '00000000000000000000000000000000';

// python-hdwallet dumps key addresses in snake_case (p2wpkh_in_p2sh), hdwallet.js in kebab-case (p2wpkh-in-p2sh)
const normalize = (key: string): string => key.replace(/[-_]/g, '').toLowerCase();

describe('Cryptocurrencies', () => {

  it.each(Object.entries(cases))('%s matches python-hdwallet', (name, expected) => {
    const cryptocurrency: any = CRYPTOCURRENCIES.getCryptocurrencyClass(name);
    expect(cryptocurrency.SYMBOL).toBe(expected.symbol);
    expect(cryptocurrency.COIN_TYPE).toBe(expected['coin-type']);
    expect(cryptocurrency.DEFAULT_PATH).toBe(expected['default-path']);

    const hdwallet = new HDWallet(cryptocurrency, { network: cryptocurrency.DEFAULT_NETWORK.NAME }).fromEntropy(
      new BIP39Entropy(ENTROPY)
    );
    expect(hdwallet.getPath()).toBe(expected.path);
    expect(hdwallet.getAddress()).toBe(expected.address);

    if (expected['dump-addresses']) {
      const addresses = hdwallet.getDump(['root'])['addresses'] ?? { };
      const normalized = Object.fromEntries(Object.entries(addresses).map(([key, value]) => [normalize(key), value]));
      for (const [key, address] of Object.entries(expected['dump-addresses'])) {
        expect(normalized[normalize(key)]).toBe(address);
      }
    }
  });
});
