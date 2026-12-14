// SPDX-License-Identifier: MIT

import { secp256k1 } from '@noble/curves/secp256k1';

import { Secp256k1Error } from '../exceptions.js';
import { PublicKeyType } from '../interfaces.js';
import { getBytes } from '../utils.js';
import { Point } from './point.js';

type NoblePoint = InstanceType<typeof secp256k1.Point>;

/** A secp256k1 public key. */
export class PublicKey {

  protected readonly publicKey: NoblePoint;

  /**
   * @param publicKey - The `@noble/curves` point of the key.
   */
  constructor(publicKey: NoblePoint) {
    this.publicKey = publicKey;
  }

  /**
   * Creates a public key from its compressed (33) or uncompressed (65) bytes.
   *
   * @param publicKey - The public key bytes, or a hex string.
   * @returns The public key.
   * @throws {Secp256k1Error} If the bytes are not a valid public key.
   */
  static fromBytes(publicKey: Uint8Array | string): PublicKey {
    const bytes = getBytes(publicKey);
    if (![PublicKey.compressedLength(), PublicKey.uncompressedLength()].includes(bytes.length)) {
      throw new Secp256k1Error('Invalid public key length', {
        expected: [PublicKey.compressedLength(), PublicKey.uncompressedLength()], got: bytes.length
      });
    }
    try {
      return new PublicKey(secp256k1.Point.fromHex(bytes));
    } catch {
      throw new Secp256k1Error('Invalid public key');
    }
  }

  /**
   * Creates a public key from a point.
   *
   * @param point - The point.
   * @returns The public key.
   */
  static fromPoint(point: Point): PublicKey {
    return new PublicKey(point.underlyingObject());
  }

  /** The length of a compressed public key, 33 bytes. */
  static compressedLength(): number {
    return 33;
  }

  /** The length of an uncompressed public key, 65 bytes. */
  static uncompressedLength(): number {
    return 65;
  }

  /** The `@noble/curves` point of the key. */
  underlyingObject(): NoblePoint {
    return this.publicKey;
  }

  /**
   * The key bytes.
   *
   * @param publicKeyType - `'compressed'` or `'uncompressed'`. (default: `'compressed'`)
   * @returns The 33 or 65 bytes.
   */
  raw(publicKeyType: PublicKeyType = 'compressed'): Uint8Array {
    return publicKeyType === 'uncompressed' ? this.rawUncompressed() : this.rawCompressed();
  }

  /** The 33-byte compressed key. */
  rawCompressed(): Uint8Array {
    return this.publicKey.toRawBytes(true);
  }

  /** The 65-byte uncompressed key. */
  rawUncompressed(): Uint8Array {
    return this.publicKey.toRawBytes(false);
  }

  /** The point of the key. */
  point(): Point {
    return new Point(this.publicKey);
  }
}
