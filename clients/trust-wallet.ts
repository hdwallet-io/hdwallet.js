// SPDX-License-Identifier: MIT

import { HDWallet } from '@hdwallet/core';
import { BIP39Mnemonic } from '@hdwallet/core/mnemonics';
import { Cryptocurrency, TheOpenNetwork } from '@hdwallet/core/cryptocurrencies';
import { Derivation, CustomDerivation } from '@hdwallet/core/derivations';
import { HD, BIP32HD } from '@hdwallet/core/hds';

// Mnemonic of the Trust Wallet Core TON test vector, its TON address is UQDYW_1eScJVxtitoBRksvoV9cCYo4uKGWLVNIHB1JqRRyQx
// https://github.com/trustwallet/wallet-core/blob/master/tests/chains/TheOpenNetwork/TWAnyAddressTests.cpp
const mnemonic: BIP39Mnemonic = new BIP39Mnemonic(
  'stuff diamond cycle federal scan spread pigeon people engage teach snack grain'
)

const standards: any = {
  'ton': {
    'hd': BIP32HD,
    'derivation': new CustomDerivation({ path: TheOpenNetwork.DEFAULT_PATH }) // m/44'/607'/0'
  }
}

function generateTrustWalletHDWallet(cryptocurrency: typeof Cryptocurrency, hd: typeof HD, network: string, derivation: Derivation, options = { }): HDWallet {
  return new HDWallet(cryptocurrency, { hd: hd, network: network, ...options }).fromMnemonic(mnemonic).fromDerivation(derivation)
}

console.log('Mnemonic:', mnemonic.getMnemonic(), '\n')

// TON, Trust Wallet uses the v4r2 wallet contract and shows its non-bounceable address
const tonHDWallet: HDWallet = generateTrustWalletHDWallet(
  TheOpenNetwork, standards['ton']['hd'], TheOpenNetwork.NETWORKS.MAINNET, standards['ton']['derivation']
)
console.log(`${tonHDWallet.getCryptocurrency()} (${tonHDWallet.getSymbol()}) wallet:`, JSON.stringify({
  path: tonHDWallet.getPath(),
  privateKey: tonHDWallet.getPrivateKey(),
  publicKey: tonHDWallet.getPublicKey().slice(2),
  address: tonHDWallet.getAddress({ walletVersion: 'v4r2', bounceable: false }),
  bounceableAddress: tonHDWallet.getAddress({ walletVersion: 'v4r2', bounceable: true })
}, null, 4))
