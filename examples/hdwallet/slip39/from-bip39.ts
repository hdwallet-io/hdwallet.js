// SPDX-License-Identifier: MIT

import { HDWallet } from '../../../src';
import { Bitcoin as Cryptocurrency } from '../../../src/cryptocurrencies';
import { BIP39Mnemonic, SLIP39Mnemonic } from '../../../src/mnemonics';
import { BIP84Derivation, CHANGES } from '../../../src/derivations';
import { BIP84HD } from '../../../src/hds';

// Back up an existing BIP39 mnemonic as SLIP39 shares: 2 of 3 shares recover it
const mnemonic: string = 'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about';
const shares: string[] = SLIP39Mnemonic.fromBIP39(mnemonic, { groups: '2/3' }).split('\n');
shares.forEach((share, index) => console.log(`Share ${index + 1}:`, share));

// Later, recover the same BIP39 words from any 2 shares, and use them as before
// (in any BIP39 wallet, on every BIP39 cryptocurrency)
const words: string = SLIP39Mnemonic.toBIP39([shares[0], shares[2]]);
console.log('Recovered BIP39 mnemonic:', words);

const hdwallet: HDWallet = new HDWallet(
  Cryptocurrency, {
    hd: BIP84HD,
    network: Cryptocurrency.NETWORKS.MAINNET
  }
).fromMnemonic(new BIP39Mnemonic(words)).fromDerivation(new BIP84Derivation({
  coinType: Cryptocurrency.COIN_TYPE,
  account: 0,
  change: CHANGES.EXTERNAL_CHAIN,
  address: 0
}));

// The same address as the original BIP39 wallet: bc1qcr8te4kr609gcawutmrza0j4xv80jy8z306fyu
console.log('Address:', hdwallet.getAddress());
