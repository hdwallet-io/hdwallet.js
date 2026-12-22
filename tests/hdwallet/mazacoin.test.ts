// SPDX-License-Identifier: MIT

import { HDWallet } from '../../src';
import { Mazacoin } from '../../src/cryptocurrencies';
import { BIP39Entropy } from '../../src/entropies';
import { BIP44HD, BIP84HD } from '../../src/hds';

// Outputs of python-hdwallet v3.8.0 from the all zeros BIP39 entropy
const VECTORS: [string, any, string, string, string, string][] = [
  [
    'mainnet', BIP44HD, "m/44'/13'/0'/0/0", 'MLhJ8cs5sG8YY6YcMs5rmqCV6hZjqF7LEE',
    'aGpgV4Riom5x1wdH7TXrsc4zJhLgYajVJMUsrYBJoUbChz5xcwi6',
    'xprv9s21ZrQH143K3GJpoapnV8SFfukcVBSfeCficPSGfubmSFDxo1kuHnLisriDvSnRRuL2Qrg5ggqHKNVpxR86QEC8w35uxmGoggxtQTPvfUu'
  ],
  [
    'mainnet', BIP84HD, "m/84'/13'/0'/0/0", 'maza1qwdjj0736p6z9j5tct3ydwxgyjy3e7085de6aae',
    'aF1YvMU3SCvBUWa3TyMSZXRyuR7RbYo4mK2m6nHKXWPuazGzCGH2',
    'zprvAWgYBBk7JR8Gjrh4UJQ2uJdG1r3WNRRfURiABBE3RvMXYSrRJL62XuezvGdPvG6GFBZduosCc1YP5wixPox7zhZLfiUm8aunE96BBa4Kei5'
  ],
  [
    'testnet', BIP44HD, "m/44'/13'/0'/0/0", 'cdYDYkC2r7jqcZquHojyCbYP1sMapXBSLU',
    'cVX94UqDS4q1dhpoQbTFpDVJ3DMU4roPjypqFMNjAetsvx6DMiQk',
    'tprv8ZgxMBicQKsPe5YMU9gHen4Ez3ApihUfykaqUorj9t6FDqy3nP6eoXiAo2ssvpAjoLroQxHqr3R5nE3a5dU3DHTjTgJDd7zrbniJr6nrCzd'
  ],
  [
    'testnet', BIP84HD, "m/84'/13'/0'/0/0", 'tmaza1qwdjj0736p6z9j5tct3ydwxgyjy3e70854zgzhr',
    'cTi1VmsY4WfF6GmZm7GqW8rHdw8D7pryCwNiVbUjtghaoxMQ1mJL',
    'vprv9DMUxX4ShgxMLfvb8sFY4xFFKyTibwTfoydH3beVutr1L3bWHhRn3f2SqSo3vdUacd6QuuUxmN8BYoGhX2J4okpwCMh4nwdq9EqbdGgioRF'
  ]
];

describe('Mazacoin', () => {

  it.each(VECTORS)('matches python-hdwallet on %s with %p', (network, hd, path, address, wif, rootXPrivateKey) => {
    const hdwallet = new HDWallet(Mazacoin, { hd, network }).fromEntropy(new BIP39Entropy('00'.repeat(16)));
    expect(hdwallet.getPath()).toBe(path);
    expect(hdwallet.getAddress()).toBe(address);
    expect(hdwallet.getWIF()).toBe(wif);
    expect(hdwallet.getRootXPrivateKey()).toBe(rootXPrivateKey);
  });

  it('has the Maza message prefix', () => {
    expect(Mazacoin.NETWORKS.MAINNET.MESSAGE_PREFIX).toBe('\x15Maza Signed Message:\n');
    expect(Mazacoin.NETWORKS.TESTNET.MESSAGE_PREFIX).toBe('\x15Maza Signed Message:\n');
  });
});
