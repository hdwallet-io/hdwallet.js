// SPDX-License-Identifier: MIT

import { HDWallet } from '../../src/hdwallet';
import { P2TRAddress } from '../../src/addresses';
import { Bitcoin } from '../../src/cryptocurrencies';
import { BIP86Derivation } from '../../src/derivations';
import { SLIP10Secp256k1ECC, SLIP10Secp256k1PrivateKey } from '../../src/eccs';
import { BIP32HD, BIP86HD } from '../../src/hds';
import { BIP39Seed } from '../../src/seeds';
import { integerToBytes } from '../../src/utils';

// BIP340 x-only keys are 32 bytes, also when they start with zero bytes; addresses checked with an
// independent BIP341 implementation
const VECTORS: [number, string][] = [
  // the output key starts with a zero byte (was a 31-byte witness program)
  [125, 'bc1pqqs6p2z66wg3x9g8szrdnygj4kck3hp2pymc6g68cmu6ygtakq2swxsyak'],
  [277, 'bc1pqp22l4ewrvkvm7lysldkemxuukhkcyhx8wsk80wf2v3k5mz6weps8ph09s'],
  // the internal key starts with a zero byte (was tweaked from 31 bytes)
  [153, 'bc1pncadcframlp7eg0gg9acygk52slrgpjh78sfl6622smamtefczysfs6h5w'],
  [246, 'bc1pw0whm6yn2ty70acms2p975k2e3zhhhmte8ljuqvgdg6r77usd42qez3hgd']
];

describe('P2TR address of keys with leading zero bytes', () => {

  it.each(VECTORS)('encodes the private key %d', (privateKey: number, address: string) => {
    const publicKey = SLIP10Secp256k1PrivateKey.fromBytes(integerToBytes(privateKey, 32)).getPublicKey();
    expect(P2TRAddress.encode(publicKey)).toBe(address);
    expect(P2TRAddress.decode(address).length).toBe(64);
  });

  it('derives the first BIP86 address of the BIP32 test vector 1 seed', () => {
    // Its output key has a leading zero byte
    const hdwallet = new HDWallet(Bitcoin, { hd: BIP86HD }).fromSeed(
      new BIP39Seed('000102030405060708090a0b0c0d0e0f')
    ).fromDerivation(new BIP86Derivation({ coinType: 0, account: 0, change: 'external-chain', address: 0 }));
    expect(hdwallet.getAddress()).toBe('bc1pqqeyhah6g75dwr942xv40h255q4nshqw4k8ylyhe7plej2eg3mnqz9w4np');
  });

  it('BIP32HD uses the witness version of the address type, P2TR is version 1', () => {
    const hd = new BIP32HD({ ecc: SLIP10Secp256k1ECC }).fromSeed('000102030405060708090a0b0c0d0e0f');
    expect(hd.getAddress({ address: 'P2TR' })).toBe(P2TRAddress.encode(hd.getPublicKey()));
    expect(hd.getAddress({ address: 'P2TR' }).startsWith('bc1p')).toBe(true);
    expect(hd.getAddress({ address: 'P2WPKH' }).startsWith('bc1q')).toBe(true);
  });
});
