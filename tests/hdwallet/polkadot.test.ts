// SPDX-License-Identifier: MIT

import { HDWallet } from '../../src';
import { PolkadotAddress, ADDRESSES } from '../../src/addresses';
import { Polkadot } from '../../src/cryptocurrencies';
import { CustomDerivation } from '../../src/derivations';
import { BIP44HD } from '../../src/hds';
import { BIP39Mnemonic } from '../../src/mnemonics';

const addresses = (require('../data/json/addresses.json') as any)['SLIP10-Ed25519'];

// [mnemonic, address index, address] at m/44'/354'/0'/0'/{index}'
const WALLET_VECTORS: [string, number, string][] = [
  // https://github.com/trustwallet/wallet-core/blob/master/swift/Tests/CoinAddressDerivationTests.swift
  ['shoot island position soft burden budget tooth cruel issue economy destroy above', 0, '13nN6BGAoJwd7Nw1XxeBCx5YcBXuYnL94Mh7i3xBprqVSsFk'],
  // https://github.com/ebellocchia/bip_utils/blob/master/tests/bip/bip44/test_bip44.py
  ...[
    '14E9StbjYhJiAfsNMEcq5tETq79Q6EqaGyebdziY214hNWDH',
    '12t8DsmWZSwJHSjNkLoku3boNVPjfxEzR31TFAk3R8Ps5JD8',
    '12KJdAGdZbuxkdjreWgAYyPJ7pUxZaiSqEPB5feaEmaSr1v',
    '16Rj6LBHXcy7VPU3RuueZ1SHS6orLXxQs1jLXMnakFX9326p',
    '1f96jQiJ3W5A6zYSHJkUeAhodj1c4no4PwPtH9EF5yjFJsf'
  ].map((address: string, index: number): [string, number, string] => [
    'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about', index, address
  ])
];

// [public key, SS58 address format, address] of Ed25519 accounts:
// https://github.com/ebellocchia/bip_utils/blob/master/tests/addr/test_substrate_addr.py
const ADDRESS_VECTORS: [string, number, string][] = [
  ['46ebddef8cd9bb167dc30878d7113b7e168e6f0646beffd77d69d39bad76b47a', 0, '12bzRJfh7arnnfPPUZHeJUaE62QLEwhK48QnH9LXeK2m1iZU'],
  ['8ebb52da3030f06e0c0c5f7d0fbacf6a22cedb1229bb4824a230fbe84bf89304', 2, 'FoTxsgYKH4AUngJAJNsqgmK85RzCc6cerkrsN18wiFfwBrn'],
  ['e92b4b43a62fa66293f315486d66a67076e860e2aad76acb8e54f9bb7c925cd9', 42, '5HLRsimRtdb11HX73JtRd79avhCMruocgDJUXdosSJK1s6nz'],
  ['2b0538c7c738a370385dc9404fbde697e29d1243d7d7f5c5e558bf4be738b82c', 70, 'ctpqudSL8v7QCi3dVRZkBK55i6JGLQuyCAxqFsTho4DCMmw87']
];

describe('Polkadot', () => {

  it.each(WALLET_VECTORS)('derives %s at index %d', (mnemonic: string, index: number, address: string) => {
    const hdwallet = new HDWallet(Polkadot).fromMnemonic(new BIP39Mnemonic(mnemonic)).fromDerivation(
      new CustomDerivation({ path: `m/44'/354'/0'/0'/${index}'` })
    );
    expect(hdwallet.getHD()).toBe('BIP32');
    expect(hdwallet.getAddress()).toBe(address);
    expect(PolkadotAddress.decode(address)).toBe(hdwallet.getPublicKey().slice(2));
  });

  it('has the Trust Wallet default path and no BIP44 HD', () => {
    expect(Polkadot.DEFAULT_PATH).toBe("m/44'/354'/0'/0'/0'");
    // BIP44HD can't harden the change and address levels, which SLIP-0010 Ed25519 requires
    expect(() => new HDWallet(Polkadot, { hd: BIP44HD })).toThrow();
  });

  it.each(ADDRESS_VECTORS)('encodes %s with SS58 format %d', (publicKey: string, prefix: number, address: string) => {
    expect(PolkadotAddress.encode(publicKey, { publicKeyAddressPrefix: prefix })).toBe(address);
    expect(PolkadotAddress.decode(address, { publicKeyAddressPrefix: prefix })).toBe(publicKey);
  });

  it.each([
    ['12bzRJfh7arnnfPPUZHeJUaE62QLEwhK48QnH9LXeK2m1iZV', 'checksum'],
    ['FoTxsgYKH4AUngJAJNsqgmK85RzCc6cerkrsN18wiFfwBrn', 'prefix'], // Kusama
    ['12bzRJfh7arnnfPPUZHeJUaE62QLEwhK48QnH9LXeK2m1i', 'length'],
    ['12bzRJfh7arnnfPPUZHeJUaE62QLEwhK48QnH9LXeK2m1iZ0', 'Base58'],
    ['', 'length']
  ])('rejects %j (%s)', (address: string, error: string) => {
    expect(() => PolkadotAddress.decode(address)).toThrow(error);
  });

  it.each([-1, 46, 47, 16384])('rejects the SS58 address format %d', (prefix: number) => {
    expect(() => PolkadotAddress.encode(ADDRESS_VECTORS[0][0], { publicKeyAddressPrefix: prefix })).toThrow('SS58 address format');
  });

  it('matches the address fixture', () => {
    const { name, encode, decode } = addresses['addresses']['Polkadot'];
    expect(PolkadotAddress.getName()).toBe(name);
    expect(ADDRESSES.getAddressClass(name)).toBe(PolkadotAddress);
    expect(PolkadotAddress.encode(addresses['public-key'])).toBe(encode);
    expect(PolkadotAddress.decode(encode)).toBe(decode);
  });
});
