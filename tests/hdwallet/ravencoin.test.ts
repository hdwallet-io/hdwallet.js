// SPDX-License-Identifier: MIT

import { HDWallet } from '../../src/hdwallet';
import { Evrmore, Foxdcoin, Ravencoin } from '../../src/cryptocurrencies';
import { BIP32HD } from '../../src/hds';
import { BIP39Seed } from '../../src/seeds';

// Testnet keys from src/test/data/base58_keys_valid.json, the same file in all three nodes:
// https://github.com/RavenProject/Ravencoin/blob/master/src/test/data/base58_keys_valid.json
const TESTNET_WIFS: [string, string, string][] = [
  ['9213qJab2HNEpMpYNBa7wHGFKKbkDn24jpANDs2huN3yi4J11ko', '36cb93b9ab1bdabf7fb9f2c04f1b9cc879933530ae7842398eef5a63a56800c2', 'wif'],
  ['cTpB4YiyKiBcPxnefsDpbnDxFDffjqJob8wGCEDXxgQ7zQoMXJdH', 'b9f4892c9e8282028fea1d2667c4dc5213564d41fc5783896a0d843fc15089f3', 'wif-compressed']
];

// Testnet root keys (tprv / tpub) of the BIP39 mnemonic "abandon abandon ... about"
const SEED = '5eb00bbddcf069084889a8ab9155568165f5c453ccb85e70811aaed6f6da5fc1' +
  '9a5ac40b389cd370d086206dec8aa6c43daea6690f20ad3d8d48b2d2ce9e38e4';
const ROOT_XPRIVATE_KEY = 'tprv8ZgxMBicQKsPe5YMU9gHen4Ez3ApihUfykaqUorj9t6FDqy3nP6eoXiAo2ssvpAjoLroQxHqr3R5nE3a5dU3DHTjTgJDd7zrbniJr6nrCzd';
const ROOT_XPUBLIC_KEY = 'tpubD6NzVbkrYhZ4XYa9MoLt4BiMZ4gkt2faZ4BcmKu2a9te4LDpQmvEz2L2yDERivHxFPnxXXhqDRkUNnQCpZggCyEZLBktV7VaSmwayqMJy1s';

describe.each([
  ['Ravencoin', Ravencoin], ['Evrmore', Evrmore], ['Foxdcoin', Foxdcoin]
])('%s testnet', (_, cryptocurrency) => {
  it.each(TESTNET_WIFS)('reads the testnet WIF %s', (wif, privateKey, wifType) => {
    const hdwallet = new HDWallet(cryptocurrency, { hd: BIP32HD, network: 'testnet' }).fromWIF(wif);
    expect(hdwallet.getPrivateKey()).toBe(privateKey);
    expect(hdwallet.getWIF(wifType)).toBe(wif);
  });

  it('uses the testnet extended key versions', () => {
    let hdwallet = new HDWallet(cryptocurrency, { hd: BIP32HD, network: 'testnet' }).fromSeed(new BIP39Seed(SEED));
    expect(hdwallet.getRootXPrivateKey()).toBe(ROOT_XPRIVATE_KEY);
    expect(hdwallet.getRootXPublicKey()).toBe(ROOT_XPUBLIC_KEY);

    hdwallet = new HDWallet(cryptocurrency, { hd: BIP32HD, network: 'testnet' }).fromXPrivateKey(ROOT_XPRIVATE_KEY);
    expect(hdwallet.getRootXPublicKey()).toBe(ROOT_XPUBLIC_KEY);
  });
});
