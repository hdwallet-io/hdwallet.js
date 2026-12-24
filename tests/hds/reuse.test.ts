// SPDX-License-Identifier: MIT

import { Cardano } from '../../src/cryptocurrencies';
import { CustomDerivation } from '../../src/derivations';
import { SLIP10Secp256k1ECC } from '../../src/eccs';
import { SeedError } from '../../src/exceptions';
import { AlgorandHD, BIP32HD, CardanoHD, ElectrumV1HD } from '../../src/hds';

const SEED = '000102030405060708090a0b0c0d0e0f';
const OTHER_SEED = 'ff'.repeat(16);
// m/0' and m/0'/1 of SEED, from BIP32 test vector 1
const XPRIVATE_KEY =
  'xprv9uHRZZhk6KAJC1avXpDAp4MDc3sQKNxDiPvvkX8Br5ngLNv1TxvUxt4cV1rGL5hj6KCesnDYUhd7oWgT11eZG7XnxHrnYeSvkzY7d2bhkJ7';
const XPUBLIC_KEY =
  'xpub68Gmy5EdvgibQVfPdqkBBCHxA5htiqg55crXYuXoQRKfDBFA1WEjWgP6LHhwBZeNK1VTsfTFUHCdrfp1bgwQ9xv5ski8PX9rL2dZXvgGDnw';
const CHILD_XPUBLIC_KEY =
  'xpub6ASuArnXKPbfEwhqN6e3mwBcDTgzisQN1wXN9BJcM47sSikHjJf3UFHKkNAWbWMiGj7Wf5uMash7SyYq527Hqck2AxYysAA7xmALppuCkwQ';

function bip32(): BIP32HD {
  return new BIP32HD({ ecc: SLIP10Secp256k1ECC });
}

describe('HD reuse', () => {

  it('clean derivation restores an imported xprivate key', () => {
    const hd = bip32().fromXPrivateKey(XPRIVATE_KEY);
    expect(hd.getRootXPrivateKey()).toBe(XPRIVATE_KEY);
    expect(hd.getRootXPublicKey()).toBe(XPUBLIC_KEY);

    hd.fromDerivation(new CustomDerivation({ path: 'm/1' }));
    expect(hd.getXPublicKey()).toBe(CHILD_XPUBLIC_KEY);

    hd.cleanDerivation();
    expect(hd.getXPrivateKey()).toBe(XPRIVATE_KEY);
    expect(hd.getXPublicKey()).toBe(XPUBLIC_KEY);
    expect(hd.getDepth()).toBe(1);

    hd.updateDerivation(new CustomDerivation({ path: 'm/1' }));
    expect(hd.getXPublicKey()).toBe(CHILD_XPUBLIC_KEY);
  });

  it('clean derivation restores an imported xpublic key', () => {
    const hd = bip32().fromXPublicKey(XPUBLIC_KEY);
    expect(hd.getRootXPublicKey()).toBe(XPUBLIC_KEY);

    hd.updateDerivation(new CustomDerivation({ path: 'm/1' }));
    expect(hd.getXPublicKey()).toBe(CHILD_XPUBLIC_KEY);
    hd.cleanDerivation();
    expect(hd.getXPublicKey()).toBe(XPUBLIC_KEY);
  });

  it('clean derivation restores the index', () => {
    const hd = bip32().fromSeed(SEED);
    const xprivateKey = hd.getXPrivateKey();

    hd.fromDerivation(new CustomDerivation({ path: "m/0'/1" }));
    hd.cleanDerivation();
    expect(hd.getIndex()).toBe(0);
    expect(hd.getXPrivateKey()).toBe(xprivateKey);
    expect(hd.getXPrivateKey()).toBe(hd.getRootXPrivateKey());
  });

  it('reuses from xpublic key', () => {
    const hd = bip32().fromSeed(OTHER_SEED);
    hd.fromXPublicKey(XPUBLIC_KEY);
    expect(hd.getSeed()).toBeNull();
    expect(hd.getRootPrivateKey()).toBeNull();
    expect(hd.getPrivateKey()).toBeNull();
    expect(hd.getXPublicKey()).toBe(XPUBLIC_KEY);

    hd.fromDerivation(new CustomDerivation({ path: 'm/1' }));
    expect(hd.getPrivateKey()).toBeNull();
    expect(hd.getXPublicKey()).toBe(CHILD_XPUBLIC_KEY);
  });

  it('reuses from private key and public key', () => {
    const other = bip32().fromSeed(OTHER_SEED);

    let hd = bip32().fromSeed(SEED);
    hd.fromPrivateKey(other.getPrivateKey()!);
    expect(hd.getPrivateKey()).toBe(other.getPrivateKey());
    expect(hd.getRootPrivateKey()).toBeNull();
    expect(hd.getXPrivateKey()).toBeNull();

    hd = bip32().fromSeed(SEED);
    hd.fromPublicKey(other.getPublicKey());
    expect(hd.getPublicKey()).toBe(other.getPublicKey());
    expect(hd.getPrivateKey()).toBeNull();
    expect(hd.getXPublicKey()).toBeNull();
  });

  it.each([
    ['BIP32', bip32],
    ['Algorand', () => new AlgorandHD()],
    ['Cardano', () => new CardanoHD({ cardanoType: Cardano.TYPES.SHELLEY_ICARUS })]
  ])('reuses from seed (%s)', (_, hdFactory: () => BIP32HD) => {
    const expected = hdFactory().fromSeed(SEED);
    let hd = hdFactory().fromSeed(OTHER_SEED).fromDerivation(
      new CustomDerivation({ path: "m/44'/0'" })
    );
    hd.fromSeed(SEED).cleanDerivation();
    expect(hd.getXPrivateKey()).toBe(expected.getXPrivateKey());

    hd = hdFactory().fromSeed(OTHER_SEED);
    hd.fromXPublicKey(expected.getXPublicKey()!);
    expect(hd.getPrivateKey()).toBeNull();
    expect(hd.getXPublicKey()).toBe(expected.getXPublicKey());
  });

  it('keeps the state on an invalid seed', () => {
    const hd = bip32().fromSeed(SEED);
    const xprivateKey = hd.getXPrivateKey();
    expect(() => hd.fromSeed('zz')).toThrow(SeedError);
    expect(hd.getXPrivateKey()).toBe(xprivateKey);
  });

  it('reuses Electrum-V1 from public key', () => {
    const other = new ElectrumV1HD().fromSeed('11'.repeat(32));
    const expected = new ElectrumV1HD().fromPublicKey(other.getMasterPublicKey()!);

    const hd = new ElectrumV1HD().fromSeed(SEED.repeat(2));
    hd.fromPublicKey(other.getMasterPublicKey()!);
    expect(hd.getSeed()).toBeNull();
    expect(hd.getMasterPrivateKey()).toBeNull();
    expect(hd.getPrivateKey()).toBeNull();
    expect(hd.getPublicKey()).toBe(expected.getPublicKey());
    expect(hd.getPublicKey()).toBe(other.getPublicKey());
  });
});
