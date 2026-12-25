// SPDX-License-Identifier: MIT

import { HDWallet } from '../../src/hdwallet';
import { Bitcoin, Ethereum, Cardano } from '../../src/cryptocurrencies';
import { BIP32HD, BIP44HD, BIP84HD, BIP86HD, CardanoHD } from '../../src/hds';
import { BIP84Derivation, BIP86Derivation } from '../../src/derivations';
import { SLIP39Entropy } from '../../src/entropies';
import { SLIP39Mnemonic, BIP39Mnemonic } from '../../src/mnemonics';
import { SLIP39Seed } from '../../src/seeds';
import { readFileSync } from 'fs';
import * as path from 'node:path';

const VECTORS: [string, string[], string, string][] = JSON.parse(
  readFileSync(path.join(__dirname, '../data/json/slip39-vectors.json'), 'utf8')
);

const BIP39_WORDS = 'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about';
// BIP84 m/84'/0'/0'/0/0 when the master secret 00..00 is the BIP32 seed (Trezor way)
const TREZOR_ADDRESS = 'bc1qsqs4ja3sm84vhtc7k3palld0nwga7tf47azjsq';
// BIP84 m/84'/0'/0'/0/0 of the BIP39 words above
const BIP39_ADDRESS = 'bc1qcr8te4kr609gcawutmrza0j4xv80jy8z306fyu';

// The fixed shares of the python-hdwallet examples (master secret ff..ff, 2 of 3, passphrase "hdwallet")
const SHARES = [
  'change industry academic acid cowboy duration alpha center kitchen alien mountain educate herd glen elephant shadow craft vegan flip ending',
  'change industry academic agency blessing endless medical evaluate adult building agree home acid squeeze satisfy umbrella beam bedroom should strategy',
  'change industry academic always boundary slow kernel ting airport duration style average depart believe deadline liberty camera preach genuine judicial'
];

const bip84 = (passphrase?: string) => new HDWallet(Bitcoin, { hd: BIP84HD, passphrase });
const address = (wallet: HDWallet) => wallet.fromDerivation(
  new BIP84Derivation({ coinType: Bitcoin.COIN_TYPE })
).getAddress();

describe('HDWallet with SLIP39', () => {

  it('gives the root key of every Trezor test vector', () => {
    for (const [description, shares, masterSecret, xprv] of VECTORS) {
      if (masterSecret) {
        const wallet = new HDWallet(Bitcoin, { hd: BIP32HD, passphrase: 'TREZOR' }).fromMnemonic(
          new SLIP39Mnemonic(shares)
        );
        expect([description, wallet.getEntropy(), wallet.getSeed(), wallet.getRootXPrivateKey()])
          .toEqual([description, masterSecret, masterSecret, xprv]);
      }
    }
  });

  it('opens the Trezor wallet of the shares', () => {
    const shares = SLIP39Mnemonic.fromEntropy('00'.repeat(16), 'english', { groups: '2/3', passphrase: 'hdwallet' }).split('\n');
    for (const chosen of [shares.slice(0, 2), shares.slice(1), [shares[0], shares[2]], shares]) {
      const wallet = bip84('hdwallet').fromMnemonic(new SLIP39Mnemonic(chosen));
      expect(wallet.getMnemonic()).toBe(chosen.join('\n'));
      expect(wallet.getEntropy()).toBe('00'.repeat(16));
      expect(address(wallet)).toBe(TREZOR_ADDRESS);
    }
    // The wrong passphrase opens another wallet
    expect(address(bip84().fromMnemonic(new SLIP39Mnemonic(shares.slice(0, 2))))).not.toBe(TREZOR_ADDRESS);

    expect(address(bip84().fromSeed(new SLIP39Seed('00'.repeat(16))))).toBe(TREZOR_ADDRESS);
    expect(address(bip84().fromEntropy(new SLIP39Entropy('00'.repeat(16))))).toBe(TREZOR_ADDRESS);
    const wallet = bip84('hdwallet').fromEntropy(new SLIP39Entropy('00'.repeat(16)));
    expect(address(wallet)).toBe(TREZOR_ADDRESS);
    expect(SLIP39Mnemonic.decode(wallet.getMnemonic()!, { passphrase: 'hdwallet' })).toBe('00'.repeat(16));
  });

  it('matches the python-hdwallet examples', () => {
    const wallet = bip84('hdwallet').fromMnemonic(new SLIP39Mnemonic(SHARES.slice(0, 2)));
    expect(wallet.getEntropy()).toBe('ff'.repeat(16));
    expect(address(wallet)).toBe('bc1q9yscq3l2yfxlvnlk3cszpqefparrv7tk24u6pl');

    const taproot = new HDWallet(Bitcoin, { hd: BIP86HD }).fromSeed(new SLIP39Seed('ff'.repeat(16)))
      .fromDerivation(new BIP86Derivation({ coinType: Bitcoin.COIN_TYPE }));
    expect(taproot.getAddress()).toBe('bc1peppjdudkn7y0kt0gs2qwkkx5qsjqctf4g68r7cpahdljs4mjxv9qpfaush');
  });

  it('backs up BIP39 words as shares', () => {
    const shares = SLIP39Mnemonic.fromBIP39(BIP39_WORDS, { groups: '2/3' }).split('\n');
    const words = SLIP39Mnemonic.toBIP39([shares[0], shares[2]]);
    expect(words).toBe(BIP39_WORDS);
    expect(address(bip84().fromMnemonic(new BIP39Mnemonic(words)))).toBe(BIP39_ADDRESS);
    // The same shares used the Trezor way give the Trezor wallet of that secret instead
    expect(address(bip84().fromMnemonic(new SLIP39Mnemonic(shares.slice(0, 2))))).toBe(TREZOR_ADDRESS);
    // Recovered words also work on chains that are not BIP32, such as Cardano
    expect(new HDWallet(Cardano, { hd: CardanoHD, cardanoType: 'byron-icarus' }).fromMnemonic(
      new BIP39Mnemonic(words)
    ).getRootXPrivateKey()).toBeTruthy();
  });

  it('is offered by the BIP32 cryptocurrencies only', () => {
    const shares = SLIP39Mnemonic.fromEntropy('00'.repeat(16));
    const wallet = new HDWallet(Ethereum, { hd: BIP44HD }).fromMnemonic(new SLIP39Mnemonic(shares));
    expect(wallet.getSeed()).toBe('00'.repeat(16));
    expect(Bitcoin.MNEMONICS.getMnemonics()).toContain('SLIP39');
    expect(Ethereum.SEEDS.getSeeds()).toContain('SLIP39');
    expect(Cardano.MNEMONICS.getMnemonics()).not.toContain('SLIP39');
    expect(() => new HDWallet(Cardano, { hd: CardanoHD, cardanoType: 'byron-icarus' }).fromMnemonic(
      new SLIP39Mnemonic(shares)
    )).toThrow();
  });
});
