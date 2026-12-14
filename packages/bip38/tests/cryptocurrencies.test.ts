// SPDX-License-Identifier: MIT

import { BIP38 } from '../src';
import { Bismuth, Bitcoin, CRYPTOCURRENCIES, ICryptocurrency, Ripple } from '../src/cryptocurrencies';

describe('cryptocurrencies', () => {
  it('has the 156 cryptocurrencies of python-bip38, each with networks and prefixes', () => {
    const classes = Object.values(CRYPTOCURRENCIES);
    expect(classes).toHaveLength(156);
    for (const cryptocurrency of classes) {
      expect(cryptocurrency.prototype).toBeInstanceOf(ICryptocurrency);
      const networks = Object.entries(cryptocurrency.NETWORKS);
      expect(networks.length).toBeGreaterThan(0);
      for (const [, prefixes] of networks) {
        expect(Number.isInteger(prefixes.wifPrefix)).toBe(true);
        expect(Number.isInteger(prefixes.addressPrefix)).toBe(true);
      }
      expect(() => new BIP38(cryptocurrency)).not.toThrow();
    }
  });

  it('keeps the prefixes and alphabets of python-bip38', () => {
    expect(Bitcoin.NETWORKS).toEqual({
      mainnet: { wifPrefix: 0x80, addressPrefix: 0x00 },
      testnet: { wifPrefix: 0xef, addressPrefix: 0x6f },
      regtest: { wifPrefix: 0xef, addressPrefix: 0x6f }
    });
    expect(Bismuth.NETWORKS.mainnet.addressPrefix).toBe(0x4f545b);
    expect(new BIP38(Ripple).alphabet).toBe(Ripple.ALPHABET);
    expect(new BIP38(Bismuth).alphabet).toBe(Bitcoin.ALPHABET);
  });
});
