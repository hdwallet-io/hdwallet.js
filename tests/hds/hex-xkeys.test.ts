// SPDX-License-Identifier: MIT

import { HDWallet } from '../../src';
import { Bitcoin, Cardano } from '../../src/cryptocurrencies';
import { BaseError } from '../../src/exceptions';
import { BIP32HD, CardanoHD } from '../../src/hds';

const SEED = '000102030405060708090a0b0c0d0e0f';

function hdwallet(cryptocurrency: any, hd: any): HDWallet {
  return new HDWallet(cryptocurrency, {
    hd: hd, network: 'mainnet', cardanoType: Cardano.TYPES.SHELLEY_ICARUS
  });
}

function sourceHD(cryptocurrency: any, hd: any): BIP32HD {
  return hd === CardanoHD
    ? new CardanoHD({ cardanoType: Cardano.TYPES.SHELLEY_ICARUS }).fromSeed(SEED)
    : new BIP32HD({ ecc: cryptocurrency.ECC }).fromSeed(SEED);
}

describe('Hex extended keys', () => {

  it.each([
    ['BIP32', Bitcoin, BIP32HD], ['Cardano', Cardano, CardanoHD]
  ])('round trips %s', (_, cryptocurrency, hd) => {
    const source = sourceHD(cryptocurrency, hd);

    const xprivateKey = source.getXPrivateKey(undefined, false)!;
    let wallet = hdwallet(cryptocurrency, hd).fromXPrivateKey(xprivateKey, false);
    expect(wallet.getXPrivateKey()).toBe(source.getXPrivateKey());

    const xpublicKey = source.getXPublicKey(undefined, false)!;
    wallet = hdwallet(cryptocurrency, hd).fromXPublicKey(xpublicKey, false);
    expect(wallet.getXPublicKey()).toBe(source.getXPublicKey());
  });

  it('rejects an invalid length', () => {
    const source = sourceHD(Bitcoin, BIP32HD);

    expect(
      () => hdwallet(Bitcoin, BIP32HD).fromXPrivateKey(source.getXPrivateKey(undefined, false)! + '00', false)
    ).toThrow(BaseError);
    expect(
      () => hdwallet(Bitcoin, BIP32HD).fromXPublicKey(source.getXPublicKey(undefined, false)!.slice(0, -2), false)
    ).toThrow(BaseError);
  });
});
