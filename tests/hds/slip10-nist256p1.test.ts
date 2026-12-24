// SPDX-License-Identifier: MIT

import * as crypto from '../../src/crypto';
import { CustomDerivation } from '../../src/derivations';
import { SLIP10Nist256p1ECC, SLIP10Secp256k1ECC } from '../../src/eccs';
import { DerivationError } from '../../src/exceptions';
import { BIP32HD } from '../../src/hds';
import { concatBytes, integerToBytes } from '../../src/utils';

// Test vectors from https://github.com/satoshilabs/slips/blob/master/slip-0010.md
const DERIVATION_RETRY_SEED = '000102030405060708090a0b0c0d0e0f';
const SEED_RETRY_SEED = 'a7305bc8df8d0951f0cb224c0e95d7707cbdf2c6ce7e8d481fec69c7ff5e9446';

describe('SLIP-0010 nist256p1', () => {

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('retries the derivation', () => {
    const hd = new BIP32HD({ ecc: SLIP10Nist256p1ECC }).fromSeed(DERIVATION_RETRY_SEED);

    hd.fromDerivation(new CustomDerivation({ path: "m/28578'" }));
    expect(hd.getChainCode()).toBe('e94c8ebe30c2250a14713212f6449b20f3329105ea15b652ca5bdfc68f6c65c2');
    expect(hd.getPrivateKey()).toBe('06f0db126f023755d0b8d86d4591718a5210dd8d024e3e14b6159d63f53aa669');
    expect(hd.getPublicKey()).toBe('02519b5554a4872e8c9c1c847115363051ec43e93400e030ba3c36b52a3e70a5b7');

    hd.updateDerivation(new CustomDerivation({ path: "m/28578'/33941" }));
    expect(hd.getDepth()).toBe(2);
    expect(hd.getParentFingerprint()).toBe('3e2b7bc6');
    expect(hd.getChainCode()).toBe('9e87fe95031f14736774cd82f25fd885065cb7c358c1edf813c72af535e83071');
    expect(hd.getPrivateKey()).toBe('092154eed4af83e078ff9b84322015aefe5769e31270f62c3f66c33888335f3a');
    expect(hd.getPublicKey()).toBe('0235bfee614c0d5b2cae260000bb1d0d84b270099ad790022c1ae0b2e782efe120');
  });

  it('retries the derivation from an xpublic key', () => {
    const xpublicKey = new BIP32HD({ ecc: SLIP10Nist256p1ECC })
      .fromSeed(DERIVATION_RETRY_SEED)
      .fromDerivation(new CustomDerivation({ path: "m/28578'" }))
      .getXPublicKey()!;

    const hd = new BIP32HD({ ecc: SLIP10Nist256p1ECC }).fromXPublicKey(xpublicKey);
    hd.fromDerivation(new CustomDerivation({ path: 'm/33941' }));
    expect(hd.getChainCode()).toBe('9e87fe95031f14736774cd82f25fd885065cb7c358c1edf813c72af535e83071');
    expect(hd.getPublicKey()).toBe('0235bfee614c0d5b2cae260000bb1d0d84b270099ad790022c1ae0b2e782efe120');
  });

  it('retries the seed', () => {
    const hd = new BIP32HD({ ecc: SLIP10Nist256p1ECC }).fromSeed(SEED_RETRY_SEED);
    expect(hd.getChainCode()).toBe('7762f9729fed06121fd13f326884c82f59aa95c57ac492ce8c9654e60efd130c');
    expect(hd.getPrivateKey()).toBe('3b8c18469a4634517d6d0b65448f8e6c62091b45540a1743c5846be55d47d88f');
  });

  it("doesn't skip an invalid index of BIP32 secp256k1", () => {
    const hd = new BIP32HD({ ecc: SLIP10Secp256k1ECC }).fromSeed(DERIVATION_RETRY_SEED);

    // No known seed reaches this case, so the HMAC output is replaced by one with a left half equal to the order
    const order = integerToBytes(SLIP10Secp256k1ECC.ORDER, 32);
    jest.spyOn(crypto, 'hmacSha512').mockImplementation(() => concatBytes(order, new Uint8Array(32)));
    expect(
      () => hd.fromDerivation(new CustomDerivation({ path: 'm/0' }))
    ).toThrow(DerivationError);
    expect(
      () => hd.fromDerivation(new CustomDerivation({ path: 'm/0' }))
    ).toThrow('Computed child key is not valid');
  });
});
