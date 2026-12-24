// SPDX-License-Identifier: MIT

import eccs from '../data/json/eccs.json';

import {
  KholawEd25519PublicKey,
  SLIP10Ed25519Point,
  SLIP10Ed25519PublicKey,
  SLIP10Ed25519Blake2bPublicKey,
  SLIP10Ed25519MoneroPublicKey
} from '../../src/eccs';
import { getBytes } from '../../src/utils';

// Points on the curve but not in the prime-order subgroup, which libsodium rejects
const INVALID_POINTS: string[] = [
  '0000000000000000000000000000000000000000000000000000000000000000',  // small order
  '0100000000000000000000000000000000000000000000000000000000000000',  // identity
  'c7176a703d4dd84fba3c0b760d10670f2a2053fa2c39ccc64ec7fd7792ac037a',  // order 8
  '98519eadf35b995233b51b5cd23e9cc5a28b639b5a4af0ec903cb960d81b7819'   // generator + order 8 point
];

const PUBLIC_KEY_CLASSES = [
  SLIP10Ed25519PublicKey, SLIP10Ed25519Blake2bPublicKey, SLIP10Ed25519MoneroPublicKey, KholawEd25519PublicKey
];

describe('Ed25519 point validation', () => {

  it.each(INVALID_POINTS)('rejects %s', (invalidPoint: string) => {
    for (const publicKeyClass of PUBLIC_KEY_CLASSES) {
      expect(() => publicKeyClass.fromBytes(getBytes(invalidPoint))).toThrow('Invalid public key bytes');
      expect(() => publicKeyClass.fromBytes(getBytes('00' + invalidPoint))).toThrow('Invalid public key bytes');
    }
    expect(() => SLIP10Ed25519Point.fromBytes(getBytes(invalidPoint))).toThrow('Invalid point bytes');
  });

  it('accepts a valid public key', () => {
    const publicKey = SLIP10Ed25519PublicKey.fromBytes(
      getBytes((eccs as any)['SLIP10-Ed25519']['compressed']['public-key'])
    );
    const encoded = (publicKey.getPoint() as any).getRawEncoded();
    expect((SLIP10Ed25519Point.fromBytes(encoded) as any).getRawEncoded()).toEqual(encoded);
  });
});
