// SPDX-License-Identifier: MIT

import {
  EllipticCurveCryptography, Point, PublicKey, PrivateKey
} from '../../../ecc.js';
import { SLIP10Ed25519ECC } from '../index.js';
import { SLIP10Ed25519MoneroPoint as _SLIP10Ed25519MoneroPoint } from './point.js';
import { SLIP10Ed25519MoneroPublicKey as _SLIP10Ed25519MoneroPublicKey } from './public-key.js';
import { SLIP10Ed25519MoneroPrivateKey as _SLIP10Ed25519MoneroPrivateKey } from './private-key.js';

/**
 * Represents the SLIP10 Ed25519 Monero elliptic curve.
 * @extends EllipticCurveCryptography
 */
export class SLIP10Ed25519MoneroECC extends EllipticCurveCryptography {

  static NAME: string = 'SLIP10-Ed25519-Monero';
  static ORDER: bigint = SLIP10Ed25519ECC.ORDER;
  static GENERATOR: Point = SLIP10Ed25519ECC.GENERATOR;
  static POINT: typeof Point = _SLIP10Ed25519MoneroPoint;
  static PUBLIC_KEY: typeof PublicKey = _SLIP10Ed25519MoneroPublicKey;
  static PRIVATE_KEY: typeof PrivateKey = _SLIP10Ed25519MoneroPrivateKey;
}

export {
  _SLIP10Ed25519MoneroPoint as SLIP10Ed25519MoneroPoint,
  _SLIP10Ed25519MoneroPublicKey as SLIP10Ed25519MoneroPublicKey,
  _SLIP10Ed25519MoneroPrivateKey as SLIP10Ed25519MoneroPrivateKey
};