// SPDX-License-Identifier: MIT

import { Secp256k1Error } from '../src/exceptions';
import { Point, PrivateKey, PublicKey, Secp256k1 } from '../src/secp256k1';
import { getBytes } from '../src/utils';
import values from './data/values.json';

const _ = values.secp256k1;

describe('secp256k1', () => {
  it('describes the curve', () => {
    expect(typeof Secp256k1.ORDER).toBe('bigint');
    expect(Secp256k1.GENERATOR).toBeInstanceOf(Point);
    expect(Secp256k1.POINT).toBe(Point);
    expect(Secp256k1.PUBLIC_KEY).toBe(PublicKey);
    expect(Secp256k1.PRIVATE_KEY).toBe(PrivateKey);
  });

  it('builds points from bytes and coordinates like python-bip38', () => {
    for (const type of ['uncompressed', 'compressed'] as const) {
      const vector = _[type].point;
      for (const point of [Point.fromBytes(vector.encode), Point.fromCoordinates(BigInt(vector.x), BigInt(vector.y))]) {
        expect(point.x()).toBe(BigInt(vector.x));
        expect(point.y()).toBe(BigInt(vector.y));
        expect(point.rawEncoded()).toEqual(getBytes(vector.encode));
        expect(point.raw()).toEqual(getBytes(vector.decode));
        expect(point.rawDecoded()).toEqual(getBytes(vector.decode));
      }
      expect(Point.fromBytes(vector.decode).rawEncoded()).toEqual(getBytes(vector.encode));
    }
  });

  it('reads public keys like python-bip38', () => {
    expect(PublicKey.uncompressedLength()).toBe(_.uncompressed.length);
    expect(PublicKey.compressedLength()).toBe(_.compressed.length);
    for (const type of ['uncompressed', 'compressed'] as const) {
      const publicKey = PublicKey.fromBytes(_[type].public_key);
      expect(publicKey.point()).toBeInstanceOf(Point);
      expect(publicKey.rawUncompressed()).toEqual(getBytes(_.uncompressed.public_key));
      expect(publicKey.rawCompressed()).toEqual(getBytes(_.compressed.public_key));
      expect(publicKey.raw(type)).toEqual(getBytes(_[type].public_key));
    }
  });

  it('reads private keys like python-bip38', () => {
    expect(PrivateKey.keyLength()).toBe(_.private_key_length);
    const privateKey = PrivateKey.fromBytes(_.private_key);
    expect(privateKey.raw()).toEqual(getBytes(_.private_key));
    expect(privateKey.publicKey().rawUncompressed()).toEqual(getBytes(_.uncompressed.public_key));
    expect(privateKey.publicKey().rawCompressed()).toEqual(getBytes(_.compressed.public_key));
  });

  it('rejects keys and points that are not on the curve', () => {
    expect(() => PrivateKey.fromBytes('00')).toThrow(Secp256k1Error);
    expect(() => PrivateKey.fromBytes('00'.repeat(32))).toThrow(Secp256k1Error);
    expect(() => PrivateKey.fromBytes(Secp256k1.ORDER.toString(16))).toThrow(Secp256k1Error);
    expect(() => PublicKey.fromBytes('02' + 'ff'.repeat(32))).toThrow(Secp256k1Error);
    expect(() => PublicKey.fromBytes('02')).toThrow(Secp256k1Error);
    expect(() => Point.fromBytes('00')).toThrow(Secp256k1Error);
    expect(() => Point.fromCoordinates(BigInt(1), BigInt(1))).toThrow(Secp256k1Error);
  });
});
