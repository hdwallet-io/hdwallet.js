// SPDX-License-Identifier: MIT

import { HDWallet } from '../../src';
import { InternetComputerAddress } from '../../src/addresses';
import { InternetComputer } from '../../src/cryptocurrencies';
import { SLIP10Secp256k1PrivateKey } from '../../src/eccs';
import { BIP39Mnemonic } from '../../src/mnemonics';
import { ICP } from '../../src/symbols';
import { getBytes } from '../../src/utils';

const MNEMONIC = 'shoot island position soft burden budget tooth cruel issue economy destroy above';

function publicKey(privateKey: string): string {
  return SLIP10Secp256k1PrivateKey.fromBytes(getBytes(privateKey)).getPublicKey().getRawCompressed().reduce(
    (hex: string, byte: number) => hex + byte.toString(16).padStart(2, '0'), ''
  );
}

describe('Internet-Computer', () => {

  it('is registered with coin type 223', () => {
    expect(InternetComputer.SYMBOL).toBe(ICP);
    expect(InternetComputer.COIN_TYPE).toBe(223);
    expect(InternetComputer.DEFAULT_PATH).toBe("m/44'/223'/0'/0/0");
  });

  it('derives the Trust Wallet account identifier and the principal', () => {
    // https://github.com/trustwallet/wallet-core/blob/master/swift/Tests/CoinAddressDerivationTests.swift
    let hdwallet = new HDWallet(InternetComputer).fromMnemonic(new BIP39Mnemonic(MNEMONIC));
    expect(hdwallet.getPath()).toBe("m/44'/223'/0'/0/0");
    expect(hdwallet.getAddress()).toBe('6f8e568160a3c8362789848dc0fa52891964473c045cc25208a305fb35b7c4ab');
    expect(hdwallet.getAddress({ addressType: 'principal' })).toBe(
      'yp2or-rd5pz-rb6ze-jc7ox-bgzsw-bdzl6-kw7hx-waxlv-opogo-csipn-yqe'
    );
    expect(hdwallet.getDump()['derivation']['addresses']).toEqual({
      'account-id': '6f8e568160a3c8362789848dc0fa52891964473c045cc25208a305fb35b7c4ab',
      principal: 'yp2or-rd5pz-rb6ze-jc7ox-bgzsw-bdzl6-kw7hx-waxlv-opogo-csipn-yqe'
    });

    hdwallet = new HDWallet(InternetComputer, { addressType: 'principal' }).fromMnemonic(new BIP39Mnemonic(MNEMONIC));
    expect(hdwallet.getAddress()).toBe('yp2or-rd5pz-rb6ze-jc7ox-bgzsw-bdzl6-kw7hx-waxlv-opogo-csipn-yqe');
  });

  it('encodes and checks account identifiers', () => {
    // https://github.com/trustwallet/wallet-core/blob/master/rust/chains/tw_internet_computer/src/address.rs
    const address = InternetComputerAddress.encode(
      publicKey('ee42eaada903e20ef6e5069f0428d552475c1ea7ed940842da6448f6ef9d48e7')
    );
    expect(address).toBe('2f25874478d06cf68b9833524a6390d0ba69c566b02f46626979a3d6a4153211');
    expect(InternetComputerAddress.decode(address)).toBe('78d06cf68b9833524a6390d0ba69c566b02f46626979a3d6a4153211');

    for (const valid of [
      'fb257577279ecac604d4780214af95aa6adc3a814f6f3d6d7ac844d1deca500a',
      'e90c48d54847f4758f1d6b589a1db2500757a49a6722d4f775e050107b4b752d',
      'a7c5baf393aed527ef6fb3869fbf84dd4e562edf9b04bd8f9bfbd6b8e6a22776',
      'bb3357cba483f268d044d4bbd4639f82c16028a76eebdf62c51bc11fc918d278'
    ]) {
      expect(InternetComputerAddress.decode(valid)).toBe(valid.slice(8));
    }

    expect(() => InternetComputerAddress.decode('3357cba483f268d044d4bbd4639f82c16028a76eebdf62c51bc11fc918d278b')).toThrow('Invalid length');
    expect(() => InternetComputerAddress.decode('3357cba483f268d044d4bbd4639f82c16028a76eebdf62c51bc11fc918d278bce')).toThrow('Invalid length');
    expect(() => InternetComputerAddress.decode('553357cba483f268d044d4bbd4639f82c16028a76eebdf62c51bc11fc918d278')).toThrow('Invalid checksum');
    expect(() => InternetComputerAddress.decode('zz3357cba483f268d044d4bbd4639f82c16028a76eebdf62c51bc11fc918d278')).toThrow('not a hex string');
  });

  it('encodes and checks principals', () => {
    // https://github.com/trustwallet/wallet-core/blob/master/rust/chains/tw_internet_computer/src/protocol/identity.rs
    const principal = InternetComputerAddress.encode(
      publicKey('227102911bb99ce7285a55f952800912b7d22ebeeeee59d77fc33a5d7c7080be'), { addressType: 'principal' }
    );
    expect(principal).toBe('hpikg-6exdt-jn33w-ndty3-fc7jc-tl2lr-buih3-cs3y7-tftkp-sfp62-gqe');
    expect(InternetComputerAddress.decode(principal, { addressType: 'principal' })).toBe(
      '971cd2ddeecd1cf1b28be914d7a5c43441f6296f1f9966a7c8aff68d'
    );

    expect(() => InternetComputerAddress.decode(principal.toUpperCase(), { addressType: 'principal' })).toThrow('not lowercase groups of five');
    expect(() => InternetComputerAddress.decode(principal.replace(/-/g, ''), { addressType: 'principal' })).toThrow('not lowercase groups of five');
    expect(() => InternetComputerAddress.decode(principal.slice(0, -1) + 'a', { addressType: 'principal' })).toThrow('Invalid checksum');
    expect(() => InternetComputerAddress.decode('aaaaa-aa', { addressType: 'principal' })).toThrow('Invalid length');
    expect(() => InternetComputerAddress.encode(publicKey('01'.repeat(32)), { addressType: 'legacy' })).toThrow(
      'Invalid Internet-Computer address type'
    );
  });
});
