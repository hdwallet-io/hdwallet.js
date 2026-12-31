// SPDX-License-Identifier: MIT

import { HDWallet } from '../../src/hdwallet';
import { Artax, BitcoinGreen, Bitcore, Digitalcoin, Divi, Shentu } from '../../src/cryptocurrencies';
import { BIP32HD, BIP44HD } from '../../src/hds';

// Private key 1, its public key is the one of the BIP173 examples. The prefixes are from chainparams.cpp of each node:
// https://github.com/artax-committee/Artax/blob/master/src/chainparams.cpp
// https://github.com/bitcoin-green/bitcoingreen/blob/master/src/chainparams.cpp
// https://github.com/bitcore-btx/BitCore/blob/master/src/chainparams.cpp
// https://github.com/DiviProject/Divi/blob/master/divi/src/chainparams.cpp
const PRIVATE_KEY = '0000000000000000000000000000000000000000000000000000000000000001';

describe('Network prefixes match each node', () => {
  it.each([
    [Artax, 'mainnet', 'P2SH', '8ZpLv9Wx9kDpG24FkWJcWHxQ8d16g8ud3h'],
    [BitcoinGreen, 'mainnet', 'P2SH', '3jm76qwVdafJSpPDTUJngngxaZunEGpcqP'],
    [Bitcore, 'mainnet', 'P2WPKH', 'btx1qw508d6qejxtdg4y5r3zarvary0c5xw7kyj28y2'],
    [Divi, 'testnet', 'P2PKH', 'y7f7RFKf49GYpZa2d6QdEHFLcEFfuoNcer'],
    [Divi, 'testnet', 'P2SH', '8y9wuFpErvgh5TCLmvdvzREBm8G3NtScZu']
  ])('%p %s %s', (cryptocurrency: any, network, addressType, address) => {
    const hdwallet = new HDWallet(cryptocurrency, { hd: BIP32HD, network }).fromPrivateKey(PRIVATE_KEY);
    expect(hdwallet.getAddress({ address: addressType })).toBe(address);
  });

  it.each([
    ['91avARGdfge8E4tZfYLoxeJ5sGBdNJQH4kvjJoQFacbgwmaKkrx', 'wif'],
    ['cMahea7zqjxrtgAbB7LSGbcQUr1uX1ojuat9jZodMN87JcbXMTcA', 'wif-compressed']
  ])('Divi testnet WIF %s', (wif, wifType) => {
    const hdwallet = new HDWallet(Divi, { hd: BIP32HD, network: 'testnet' }).fromWIF(wif);
    expect(hdwallet.getPrivateKey()).toBe(PRIVATE_KEY);
    expect(hdwallet.getWIF(wifType)).toBe(wif);
  });

  // BIP32 test vector 1, chain m. Digitalcoin has the same versions as Bitcoin:
  // https://github.com/lomtax/digitalcoin/blob/master/src/chainparams.cpp
  it('Digitalcoin uses the xpub version 0x0488b21e', () => {
    const xprv = 'xprv9s21ZrQH143K3QTDL4LXw2F7HEK3wJUD2nW2nRk4stbPy6cq3jPPqjiChkVvvNKmPGJxWUtg6LnF5kejMRNNU3TGtRBeJgk33yuGBxrMPHi';
    const xpub = 'xpub661MyMwAqRbcFtXgS5sYJABqqG9YLmC4Q1Rdap9gSE8NqtwybGhePY2gZ29ESFjqJoCu1Rupje8YtGqsefD265TMg7usUDFdp6W1EGMcet8';
    expect(new HDWallet(Digitalcoin, { hd: BIP32HD }).fromXPrivateKey(xprv).getRootXPublicKey()).toBe(xpub);
    expect(new HDWallet(Digitalcoin, { hd: BIP32HD }).fromXPublicKey(xpub).getRootXPublicKey()).toBe(xpub);
  });

  // Public key and address of account 17401 on shentu-2.2:
  // https://rest.cosmos.directory/shentu/cosmos/auth/v1beta1/accounts/shentu1qqqfud66y7v0ss5n38jz8xa0eaa0twmqunadpy
  it('Shentu uses the shentu prefix', () => {
    const hdwallet = new HDWallet(Shentu, { hd: BIP44HD })
      .fromPublicKey('03c87596f6e588d48ccd95fadd1c9e465df836396ee7977f98d6d3a417d80ab303');
    expect(hdwallet.getAddress()).toBe('shentu1qqqfud66y7v0ss5n38jz8xa0eaa0twmqunadpy');
  });
});
