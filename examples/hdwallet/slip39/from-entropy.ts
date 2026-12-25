// SPDX-License-Identifier: MIT

import { HDWallet } from '../../../src';
import { Ethereum as Cryptocurrency } from '../../../src/cryptocurrencies';
import { SLIP39Entropy, SLIP39_ENTROPY_STRENGTHS } from '../../../src/entropies';
import { BIP44Derivation, CHANGES } from '../../../src/derivations';
import { BIP44HD } from '../../../src/hds';

// A new random 256-bit master secret, kept as one (1-of-1) SLIP39 share
const hdwallet: HDWallet = new HDWallet(
  Cryptocurrency, {
    hd: BIP44HD,
    network: Cryptocurrency.NETWORKS.MAINNET
  }
).fromEntropy(new SLIP39Entropy(
  SLIP39Entropy.generate(SLIP39_ENTROPY_STRENGTHS.TWO_HUNDRED_FIFTY_SIX)
)).fromDerivation(new BIP44Derivation({
  coinType: Cryptocurrency.COIN_TYPE,
  account: 0,
  change: CHANGES.EXTERNAL_CHAIN,
  address: '0-1'
}));

console.log('Share:', hdwallet.getMnemonic());  // 33 words
console.log(JSON.stringify(hdwallet.getDumps(['root', 'indexes']), null, 4));
