// SPDX-License-Identifier: MIT

import { HDWallet } from '../../../src';
import { Bitcoin as Cryptocurrency } from '../../../src/cryptocurrencies';
import { SLIP39Mnemonic } from '../../../src/mnemonics';
import { BIP84Derivation, CHANGES } from '../../../src/derivations';
import { BIP84HD } from '../../../src/hds';

// Any 2 of the 3 shares of the master secret ff..ff, made with the passphrase "hdwallet"
const shares: string[] = [
  'change industry academic acid cowboy duration alpha center kitchen alien mountain educate herd glen elephant shadow craft vegan flip ending',
  'change industry academic always boundary slow kernel ting airport duration style average depart believe deadline liberty camera preach genuine judicial'
];

const hdwallet: HDWallet = new HDWallet(
  Cryptocurrency, {
    hd: BIP84HD,
    network: Cryptocurrency.NETWORKS.MAINNET,
    passphrase: 'hdwallet'
  }
).fromMnemonic(new SLIP39Mnemonic(shares)).fromDerivation(new BIP84Derivation({
  coinType: Cryptocurrency.COIN_TYPE,
  account: 0,
  change: CHANGES.EXTERNAL_CHAIN,
  address: 0
}));

console.log(JSON.stringify(hdwallet.getDump(['indexes']), null, 4));

// console.log('Entropy:', hdwallet.getEntropy());  // ffffffffffffffffffffffffffffffff
// console.log('Seed:', hdwallet.getSeed());  // ffffffffffffffffffffffffffffffff
// console.log('Address:', hdwallet.getAddress());  // bc1q9yscq3l2yfxlvnlk3cszpqefparrv7tk24u6pl
