// SPDX-License-Identifier: MIT

import { HDWallet } from '../../src/hdwallet';
import { BitcoinCash, BitcoinCashSLP, eCash } from '../../src/cryptocurrencies';
import { BIP39Entropy } from '../../src/entropies';
import { AddressError } from '../../src/exceptions';
import { BIP32HD, BIP44HD } from '../../src/hds';

// Outputs of python-hdwallet v3.7.0 for the same keys, see tests/data/json/bitcoincash.json
const cases = require('../data/json/bitcoincash.json') as {
  cryptocurrency: string; network: string; ['public-key-type']: string; source: string; path: string;
  ['default-address']: string; addresses: Record<string, string | null>; ['dump-addresses']: Record<string, string>;
}[];
const CRYPTOCURRENCIES: Record<string, any> = {
  'Bitcoin-Cash': BitcoinCash, 'Bitcoin-Cash-SLP': BitcoinCashSLP, 'eCash': eCash
};
const ENTROPY = '00000000000000000000000000000000';

function hdwallet(cryptocurrency: any, options: Record<string, any> = { }): HDWallet {
  return new HDWallet(cryptocurrency, { hd: BIP44HD, network: 'mainnet', ...options }).fromEntropy(
    new BIP39Entropy(ENTROPY)
  );
}

describe('Bitcoin Cash, Bitcoin Cash SLP & eCash', () => {

  it.each(cases.map((c) => [`${c.cryptocurrency} ${c.network} ${c['public-key-type']} from ${c.source}`, c]))(
    'matches python-hdwallet for %s', (_, c: any) => {
      const options = { network: c.network, publicKeyType: c['public-key-type'] };
      const wallet = c.source === 'private-key' ?
        new HDWallet(CRYPTOCURRENCIES[c.cryptocurrency], { hd: BIP32HD, ...options }).fromPrivateKey(
          '0000000000000000000000000000000000000000000000000000000000000001'
        ) : hdwallet(CRYPTOCURRENCIES[c.cryptocurrency], options);

      expect(wallet.getPath()).toBe(c.path);
      expect(wallet.getAddress()).toBe(c['default-address']);
      for (const [key, expected] of Object.entries(c.addresses)) {
        const [address, addressType] = key.split(':');
        if (expected === null) {
          expect(() => wallet.getAddress({ address, addressType })).toThrow(AddressError);
        } else {
          expect(wallet.getAddress({ address, addressType })).toBe(expected);
        }
      }
      expect(wallet.getDump(['root'])['addresses']).toEqual(c['dump-addresses']);
    }
  );

  it('generates token-aware CashAddr addresses for Bitcoin Cash', () => {
    const wallet = hdwallet(BitcoinCash);

    expect(wallet.getAddress()).toBe('bitcoincash:qqyx49mu0kkn9ftfj6hje6g2wfer34yfnq5tahq3q6');
    expect(wallet.getAddress({ addressType: 'token' })).toBe('bitcoincash:zqyx49mu0kkn9ftfj6hje6g2wfer34yfnqnpwfwhlf');
    expect(hdwallet(BitcoinCash, { addressType: 'token' }).getAddress()).toBe(
      'bitcoincash:zqyx49mu0kkn9ftfj6hje6g2wfer34yfnqnpwfwhlf'
    );

    const addresses = wallet.getDump(['root'])['addresses'];
    expect(addresses['std-bitcoincash']).toBe('bitcoincash:qqyx49mu0kkn9ftfj6hje6g2wfer34yfnq5tahq3q6');
    expect(addresses['token-bitcoincash']).toBe('bitcoincash:zqyx49mu0kkn9ftfj6hje6g2wfer34yfnqnpwfwhlf');
    expect(addresses).not.toHaveProperty('token-p2pkh');
    expect(addresses).not.toHaveProperty('token-p2sh');

    expect(() => wallet.getAddress({ address: 'P2PKH', addressType: 'token' })).toThrow(
      'Token-aware addresses are only available as CashAddr'
    );
  });

  it.each([['Bitcoin-Cash-SLP', BitcoinCashSLP], ['eCash', eCash]])('%s has no token-aware addresses', (_, cryptocurrency) => {
    const wallet = hdwallet(cryptocurrency);

    expect(cryptocurrency.ADDRESS_TYPES.getAddressTypes()).not.toContain('token');
    expect(Object.keys(wallet.getDump(['root'])['addresses']).some((key) => key.startsWith('token-'))).toBe(false);
    expect(() => wallet.getAddress({ address: 'BitcoinCash', addressType: 'token' })).toThrow('address type');
  });

  it.each([['Bitcoin-Cash', BitcoinCash], ['Bitcoin-Cash-SLP', BitcoinCashSLP], ['eCash', eCash]])(
    '%s has no SegWit addresses', (_, cryptocurrency) => {
      expect(cryptocurrency.ADDRESSES.getAddresses()).toEqual(['BitcoinCash', 'P2PKH', 'P2SH']);
      expect(cryptocurrency.SEMANTICS).toEqual(['p2pkh', 'p2sh']);
      expect(() => hdwallet(cryptocurrency).getAddress({ address: 'P2WPKH' })).toThrow(AddressError);
    }
  );
});
