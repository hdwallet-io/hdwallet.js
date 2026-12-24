// SPDX-License-Identifier: MIT

import { HDWallet } from '../../src/hdwallet';
import { Dogecoin } from '../../src/cryptocurrencies';
import { BIP44HD } from '../../src/hds';

// [private key, wif] from the test data of Dogecoin Core:
// https://github.com/dogecoin/dogecoin/blob/master/src/test/data/base58_keys_valid.json
const VECTORS: Record<string, Record<string, [string, string]>> = {
  mainnet: {
    'wif': ['81517fd848ebfeda7e2c684e7a3f5ebbb28b15d52d33d8a201d8873a0cdaf761', '6K7a8wZW8A1oZxNd7wZz8PhgAAaDxybkzNpD1sGVvmSaBmc3Hg2'],
    'wif-compressed': ['0e017cc6ad98c6646a1139114e8dcd9bf2537f3e0306a2f43dea03f91fea370a', 'QP5rQxpaP8HHPEdCEqxTjiHGWRvsyPvzZJeJ9BCxpfT13FN9VesQ']
  },
  testnet: {
    'wif': ['73423bf1fa6526ee571f3b4b4ad19799c81d40ce5c18a37d87dc38b55746627d', '96MAePnF8ppQm8165ABvzSEShnNy3vgxjmMhcqEkQVZ9FtPV2XL'],
    'wif-compressed': ['ae03398655b29f80badf1e6909e75ccf9bcdb6062e8886d0aca4b3d46a82aa83', 'ckaDjxhDsVyZTHLUF7uoojCXVYcciUGeEk53VFzKUJsKUKhnbUnZ']
  }
};

describe('Dogecoin', () => {

  it('has the WIF prefixes of Dogecoin Core', () => {
    expect(Dogecoin.NETWORKS.MAINNET.WIF_PREFIX).toBe(0x9e);
    expect(Dogecoin.NETWORKS.TESTNET.WIF_PREFIX).toBe(0xf1);
  });

  it.each(['mainnet', 'testnet'])('gives the %s WIF of a private key', (network: string) => {
    for (const [wifType, [privateKey, wif]] of Object.entries(VECTORS[network])) {
      const hdwallet = new HDWallet(Dogecoin, { hd: BIP44HD, network: network }).fromPrivateKey(privateKey);
      expect(hdwallet.getWIF(wifType)).toBe(wif);
    }
  });

  it.each(['mainnet', 'testnet'])('reads a %s WIF', (network: string) => {
    for (const [wifType, [privateKey, wif]] of Object.entries(VECTORS[network])) {
      const hdwallet = new HDWallet(Dogecoin, { hd: BIP44HD, network: network }).fromWIF(wif);
      expect(hdwallet.getPrivateKey()).toBe(privateKey);
      expect(hdwallet.getWIFType()).toBe(wifType);
    }
  });
});
