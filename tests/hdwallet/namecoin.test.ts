// SPDX-License-Identifier: MIT

import { HDWallet } from '../../src/hdwallet';
import { Namecoin } from '../../src/cryptocurrencies';
import { BIP44HD } from '../../src/hds';

// Address and wif from the tests of iancoleman/bip39:
// https://github.com/iancoleman/bip39/blob/master/tests/spec/tests.js
const PRIVATE_KEY = 'cf05e2029714b97f03e7c3993f80e146b0c3bc2c98f1ef6115f79b91835226f7';
const ADDRESS = 'Mw2vK2Bvex1yYtYF6sfbEg2YGoUc98YUD2';
const WIF = 'TkJvbqVdNnGsCtFaV2nE8x3qqhYnYriRkGAB4747cEDRg9VUKKiz';

describe('Namecoin', () => {

  it('has the WIF prefix of Namecoin Core', () => {
    expect(Namecoin.NETWORKS.MAINNET.WIF_PREFIX).toBe(0xb4);
  });

  it('gives the WIF of a private key', () => {
    const hdwallet = new HDWallet(Namecoin, { hd: BIP44HD }).fromPrivateKey(PRIVATE_KEY);
    expect(hdwallet.getAddress()).toBe(ADDRESS);
    expect(hdwallet.getWIF()).toBe(WIF);
  });

  it('reads a WIF', () => {
    const hdwallet = new HDWallet(Namecoin, { hd: BIP44HD }).fromWIF(WIF);
    expect(hdwallet.getPrivateKey()).toBe(PRIVATE_KEY);
    expect(hdwallet.getAddress()).toBe(ADDRESS);
  });
});
