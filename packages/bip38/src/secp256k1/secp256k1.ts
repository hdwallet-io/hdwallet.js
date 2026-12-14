// SPDX-License-Identifier: MIT

import { secp256k1 } from '@noble/curves/secp256k1';

import { Point } from './point.js';
import { PublicKey } from './public-key.js';
import { PrivateKey } from './private-key.js';

/** The secp256k1 curve: its order and generator, and its point and key classes. */
export class Secp256k1 {

  /** The order of the curve's group. */
  static ORDER: bigint = secp256k1.CURVE.n;
  /** The generator point. */
  static GENERATOR: Point = new Point(secp256k1.Point.BASE);
  /** The point class. */
  static POINT: typeof Point = Point;
  /** The public key class. */
  static PUBLIC_KEY: typeof PublicKey = PublicKey;
  /** The private key class. */
  static PRIVATE_KEY: typeof PrivateKey = PrivateKey;
}
