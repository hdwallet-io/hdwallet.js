// SPDX-License-Identifier: MIT

import { CryptocurrencyError } from '../src/exceptions';
import { BIP38 } from '../src';
import { CRYPTOCURRENCIES } from '../src/cryptocurrencies';
// The cryptocurrency classes of @hdwallet/core, from the repository root
import { CRYPTOCURRENCIES as CORE_CRYPTOCURRENCIES } from '../../../src/cryptocurrencies';
import { Bitcoin, Ethereum, Litecoin, Ripple } from '../../../src/cryptocurrencies';

const WIF = '5KN7MzqK5wt2TP1fQCYyHBtDrXdJuXbUzm4A9rKAteGu3Qi5CVR';
const PASSPHRASE = 'TestingOneTwoThree';
const ENCRYPTED_WIF = '6PRVWUbkzzsbcVac2qwfssoUJAN1Xhrg6bNk8J7Nzm5H7kxEbn2Nh2ZoGg';

describe('@hdwallet/core cryptocurrencies', () => {
  it('encrypts and decrypts with a core cryptocurrency class', () => {
    const bip38 = new BIP38(Bitcoin, 'mainnet');
    expect(bip38.networks).toEqual(['mainnet', 'testnet', 'regtest']);
    expect(bip38.encryptSync(WIF, PASSPHRASE)).toBe(ENCRYPTED_WIF);
    expect(bip38.decryptSync(ENCRYPTED_WIF, PASSPHRASE)).toBe(WIF);
    expect(new BIP38(Ripple).alphabet).toBe(Ripple.PARAMS!.ALPHABET);
    expect(new BIP38(Litecoin, 'testnet').network).toBe('testnet');
  });

  it('rejects core cryptocurrencies without BIP38 support', () => {
    expect(() => new BIP38(Ethereum)).toThrow(CryptocurrencyError);
    expect(() => new BIP38(Ethereum)).toThrow('Ethereum does not support BIP38');
  });

  it('reads the same prefixes as the bip38 cryptocurrency of the same name', () => {
    const own = Object.fromEntries(Object.values(CRYPTOCURRENCIES).map((c) => [c.name.toLowerCase(), c]));
    let compared = 0;
    for (const core of CORE_CRYPTOCURRENCIES.getClasses() as any[]) {
      if (!core.SUPPORT_BIP38) continue;
      const match = own[core.name.toLowerCase()];
      if (!match) continue;
      const a = new BIP38(core), b = new BIP38(match);
      for (const network of a.networks.filter((n) => b.networks.includes(n))) {
        expect([core.name, network, (a as any).networkOf(network)]).toEqual([core.name, network, (b as any).networkOf(network)]);
      }
      expect(a.alphabet).toBe(b.alphabet);
      compared++;
    }
    expect(compared).toBeGreaterThan(100);
  });
});
