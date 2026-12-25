// SPDX-License-Identifier: MIT

import { HDWallet } from '../../../src';
import { Bitcoin as Cryptocurrency } from '../../../src/cryptocurrencies';
import { SLIP39Seed } from '../../../src/seeds';
import { BIP86Derivation, CHANGES } from '../../../src/derivations';
import { BIP86HD } from '../../../src/hds';

// The SLIP39 seed is the recovered master secret, used directly as the BIP32 seed
const hdwallet: HDWallet = new HDWallet(
  Cryptocurrency, {
    hd: BIP86HD,
    network: Cryptocurrency.NETWORKS.MAINNET
  }
).fromSeed(new SLIP39Seed(
  'ffffffffffffffffffffffffffffffff'
)).fromDerivation(new BIP86Derivation({
  coinType: Cryptocurrency.COIN_TYPE,
  account: 0,
  change: CHANGES.EXTERNAL_CHAIN,
  address: 0
}));

console.log(JSON.stringify(hdwallet.getDump(['indexes']), null, 4));

// console.log('Address:', hdwallet.getAddress());  // bc1peppjdudkn7y0kt0gs2qwkkx5qsjqctf4g68r7cpahdljs4mjxv9qpfaush
