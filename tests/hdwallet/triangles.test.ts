// SPDX-License-Identifier: MIT

import { HDWallet } from '../../src';
import { CRYPTOCURRENCIES, Triangles, getCryptocurrency } from '../../src/cryptocurrencies';
import { BIP44Derivation } from '../../src/derivations';
import { BIP39Mnemonic } from '../../src/mnemonics';
import { TRI } from '../../src/symbols';

const MNEMONIC = 'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about';

// [passphrase, address index, address, wif] at m/44'/2223'/0'/0/{index}, addresses checked with bip_utils
const WALLET_VECTORS: [string, number, string, string][] = [
  ['', 0, 'TWrw4PfBWQkanfBfEVrAhLkhjyJaMQLNE6', 'VcyL8QyEZ662TMq8TTDoHMkA9pKBUMUpjg7iteNVNVN8jSe5gCqs'],
  ['', 1, 'TBJZfB8YUHdo1iXSa1TRtoycL8rHAmiUPk', 'Vb1mTyZ2RYDZWQPACkATbZpbvB5AHkB4HSxiw9mA2hPJcT2b9uzV'],
  ['25th word', 2, 'TVV38ypCEuAZVcvbE3WFMgKcqdUxAzSnVr', 'Veyp7ST8cGTcyFWKY2GHCb5TsmpK5nYqe7pcXzeU6qarwERNfjK8']
];

describe('Triangles', () => {

  it('is registered with coin type 2223', () => {
    expect(getCryptocurrency(TRI)).toBe(Triangles);
    expect(CRYPTOCURRENCIES.getCryptocurrencyClass('Triangles')).toBe(Triangles);
    expect(Triangles.COIN_TYPE).toBe(2223);
    expect(Triangles.SUPPORT_BIP38).toBe(true);
  });

  it.each(WALLET_VECTORS)('derives the address with passphrase %j at index %d', (passphrase, index, address, wif) => {
    const hdwallet = new HDWallet(Triangles, { passphrase }).fromMnemonic(new BIP39Mnemonic(MNEMONIC)).fromDerivation(
      new BIP44Derivation({ coinType: Triangles.COIN_TYPE, address: index })
    );
    expect(hdwallet.getPath()).toBe(`m/44'/2223'/0'/0/${index}`);
    expect(hdwallet.getAddress()).toBe(address);
    expect(hdwallet.getWIF()).toBe(wif);
  });

  it('uses the default path', () => {
    const hdwallet = new HDWallet(Triangles).fromMnemonic(new BIP39Mnemonic(MNEMONIC));
    expect(hdwallet.getPath()).toBe("m/44'/2223'/0'/0/0");
    expect(hdwallet.getAddress()).toBe(WALLET_VECTORS[0][2]);
  });

  it('derives the address from a public key', () => {
    const hdwallet = new HDWallet(Triangles).fromPublicKey(
      '03a6212cad0d8dd17792309c23668ba37aceaf38bbe7e4e6f67e0f4dfeb18579a1'
    );
    expect(hdwallet.getAddress()).toBe(WALLET_VECTORS[0][2]);
    expect(hdwallet.getPrivateKey()).toBeNull();
  });
});
