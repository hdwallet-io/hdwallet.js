// SPDX-License-Identifier: MIT

import { HDWallet } from '../../src/hdwallet';
import { Algorand, Bitcoin, Cardano } from '../../src/cryptocurrencies';
import { CustomDerivation } from '../../src/derivations';
import { DerivationError } from '../../src/exceptions';
import { AlgorandHD, BIP32HD, CardanoHD } from '../../src/hds';
import { BIP39Mnemonic } from '../../src/mnemonics';

const MNEMONIC = 'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about';
// BIP32 serializes the depth as a single byte, so 255 is the deepest serializable extended key
const MAX_DEPTH = 255;

function hdwallet(cryptocurrency: any, hd: any): HDWallet {
  return new HDWallet(cryptocurrency, {
    hd: hd, network: 'mainnet', cardanoType: Cardano.TYPES.SHELLEY_ICARUS
  }).fromMnemonic(new BIP39Mnemonic(MNEMONIC));
}

describe('HD derivation depth', () => {

  it.each([
    ['BIP32', Bitcoin, BIP32HD, "/0'"],
    ['Cardano', Cardano, CardanoHD, "/0'"]
  ])('%s derives up to depth 255 and rejects deeper', (_, cryptocurrency, hd, level) => {
    const maxDepthHDWallet = hdwallet(cryptocurrency, hd).fromDerivation(
      new CustomDerivation({ path: 'm' + (level as string).repeat(MAX_DEPTH) })
    );
    expect(maxDepthHDWallet.getDepth()).toBe(MAX_DEPTH);
    expect(maxDepthHDWallet.getXPrivateKey()).toBeTruthy();
    expect(maxDepthHDWallet.getXPublicKey()).toBeTruthy();

    expect(() => hdwallet(cryptocurrency, hd).fromDerivation(
      new CustomDerivation({ path: 'm' + (level as string).repeat(MAX_DEPTH + 1) })
    )).toThrow(DerivationError);
    expect(() => hdwallet(cryptocurrency, hd).fromDerivation(
      new CustomDerivation({ path: 'm' + (level as string).repeat(MAX_DEPTH + 1) })
    )).toThrow("Derivation depth can't exceed 255");
  });

  it('Algorand private keys stop at 19 levels, watch-only wallets reach depth 255', () => {
    // Algorand private keys exceed the Ed25519 scalar limit after 19 levels, hardened or not
    expect(() => hdwallet(Algorand, AlgorandHD).fromDerivation(
      new CustomDerivation({ path: 'm' + '/0'.repeat(20) })
    )).toThrow('exceeds Ed25519 scalar limit');

    // A watch-only wallet (xpub) has no such limit, so it reaches the maximum depth
    const xpublicKey = hdwallet(Algorand, AlgorandHD).getXPublicKey() as string;
    const maxDepthHDWallet = new HDWallet(Algorand, { hd: AlgorandHD, network: 'mainnet' })
      .fromXPublicKey(xpublicKey, true, false)
      .fromDerivation(new CustomDerivation({ path: 'm' + '/0'.repeat(MAX_DEPTH) }));
    expect(maxDepthHDWallet.getDepth()).toBe(MAX_DEPTH);
    expect(maxDepthHDWallet.getXPublicKey()).toBeTruthy();

    expect(() => new HDWallet(Algorand, { hd: AlgorandHD, network: 'mainnet' })
      .fromXPublicKey(xpublicKey, true, false)
      .fromDerivation(new CustomDerivation({ path: 'm' + '/0'.repeat(MAX_DEPTH + 1) }))
    ).toThrow("Derivation depth can't exceed 255");
  });

  it('rejects deriving past depth 255 from an xpublic key', () => {
    const xpublicKey = hdwallet(Bitcoin, BIP32HD).fromDerivation(
      new CustomDerivation({ path: 'm' + '/0'.repeat(MAX_DEPTH) })
    ).getXPublicKey() as string;

    const xpublicKeyHDWallet = new HDWallet(Bitcoin, { hd: BIP32HD, network: 'mainnet' }).fromXPublicKey(xpublicKey, true, false);
    expect(xpublicKeyHDWallet.getDepth()).toBe(MAX_DEPTH);

    expect(() => xpublicKeyHDWallet.fromDerivation(
      new CustomDerivation({ path: 'm/0' })
    )).toThrow("Derivation depth can't exceed 255");
  });
});
