// SPDX-License-Identifier: MIT

import { HDWallet } from '../../src/hdwallet';
import { Bismuth } from '../../src/cryptocurrencies';
import { AddressError } from '../../src/exceptions';
import { BIP32HD, BIP44HD } from '../../src/hds';
import { BIP39Mnemonic } from '../../src/mnemonics';

// Private key and ECDSA addresses from the official Bismuth polysign test vectors:
// https://github.com/bismuthfoundation/polysign/blob/master/tests/test_addresses.py
const PRIVATE_KEY = 'e5b42f3c3fe02e161d42ff4707a174a5715b2badc7d4d3aebbea9081bd9123d5';
const VECTORS: Record<string, { address: string; wif: string }> = {
  mainnet: {
    address: 'Bis1SAk19HCWpDAThwFiaP9xA6zWjzsga7Hog',
    wif: 'L4vE1dNdgKY8bhnVkAd4abAynRfvLoM2f2wPkQsfRRhqpm2a8kCU'
  },
  testnet: {
    address: 'tBisH4YbEridY7Xw2Dv5sP727VA7tV2j5fTk7',
    wif: 'cVHDUYNV7PEPm9Fm8aSBwug3QeyL1FSij55rrqLAvYMr5W7treVD'
  }
};
const MNEMONIC = 'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about';

describe('Bismuth', () => {

  it('has the Bismuth configuration', () => {
    expect(Bismuth.NAME).toBe('Bismuth');
    expect(Bismuth.SYMBOL).toBe('BIS');
    expect(Bismuth.COIN_TYPE).toBe(209);
    expect(Bismuth.SUPPORT_BIP38).toBe(true);
    expect(Bismuth.DEFAULT_PATH).toBe("m/44'/209'/0'/0/0");
    expect(Bismuth.ADDRESSES.getAddresses()).toEqual(['P2PKH']);
    expect(Bismuth.NETWORKS.MAINNET.PUBLIC_KEY_ADDRESS_PREFIX).toBe(0x4f545b);
    expect(Bismuth.NETWORKS.TESTNET.PUBLIC_KEY_ADDRESS_PREFIX).toBe(0x017ab685);
  });

  it.each(['mainnet', 'testnet'])('generates the polysign %s address from a private key', (network) => {
    const hdwallet = new HDWallet(Bismuth, { hd: BIP32HD, network: network }).fromPrivateKey(PRIVATE_KEY);

    expect(hdwallet.getAddress()).toBe(VECTORS[network].address);
    expect(hdwallet.getWIF()).toBe(VECTORS[network].wif);
    expect(hdwallet.getDump(['root'])['address']).toBe(VECTORS[network].address);
  });

  it.each(['mainnet', 'testnet'])('generates the polysign %s address from a WIF', (network) => {
    const hdwallet = new HDWallet(Bismuth, { hd: BIP32HD, network: network }).fromWIF(VECTORS[network].wif);

    expect(hdwallet.getPrivateKey()).toBe(PRIVATE_KEY);
    expect(hdwallet.getAddress()).toBe(VECTORS[network].address);
  });

  it('generates a Bismuth address from a mnemonic', () => {
    const hdwallet = new HDWallet(Bismuth, { hd: BIP44HD, network: 'mainnet' }).fromMnemonic(
      new BIP39Mnemonic(MNEMONIC)
    );

    expect(hdwallet.getPath()).toBe("m/44'/209'/0'/0/0");
    expect(hdwallet.getAddress()).toBe('Bis1LenEHPex4WwY3BLxFGRmxNtsvKqgxkSbh');
    expect(() => hdwallet.getAddress({ address: 'P2SH' })).toThrow(AddressError);
  });
});
