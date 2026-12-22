// SPDX-License-Identifier: MIT

import { Derivation } from './derivation.js';
import { hmacSha256 } from '../crypto.js';
import { getBytes, normalizeDerivation } from '../utils.js';
import { DerivationOptionsInterface } from '../interfaces.js';
import { DerivationType } from '../types.js';
import { DerivationError } from '../exceptions.js';

/**
 * LNURL-auth (LUD-05) linking key derivation for BIP32 based wallets.
 *
 * A wallet has one `hashingKey` at `m/138'/0`. The domain name of a service is hashed with
 * HMAC-SHA256, using the private key of the `hashingKey` as the key, and the first 16 bytes of
 * the hash are read as four big-endian unsigned 32-bit integers. Those integers are the last four
 * indexes of the service specific `linkingKey` path `m/138'/<long1>/<long2>/<long3>/<long4>`.
 *
 * An integer of `0x80000000` or more is a hardened index, so it is shown with `'` in the path.
 */
export class LNURLAuthDerivation extends Derivation {

  protected purpose: DerivationType = [ 138, true ];
  protected hashing: DerivationType = [ 0, false ];

  /**
   * Without options the derivation is the `hashingKey` path `m/138'/0`. With a hashing key and a
   * domain name it is the `linkingKey` path of that service. A path can be given instead to restore
   * a `linkingKey` path which is already known.
   *
   * @param options - `hashingKey` (the 32-byte private key of the hashing key, as hex or bytes) and
   *   `domain` (the domain name of the service), or `path`.
   */
  constructor(options: DerivationOptionsInterface = { }) {
    const fromHashingKey: boolean = options.hashingKey !== undefined || options.domain !== undefined;
    if (fromHashingKey && options.path !== undefined) {
      throw new DerivationError("Path can't be used together with hashing key and domain");
    }
    super({ path: fromHashingKey ? undefined : (options.path ?? LNURLAuthDerivation.getHashingKeyPath()) });
    if (fromHashingKey) {
      this.fromHashingKey(options.hashingKey as string | Uint8Array, options.domain as string);
    } else {
      if (
        this.derivations.length === 0 ||
        this.derivations[0][0] !== this.purpose[0] ||
        this.derivations[0][this.derivations[0].length - 1] !== this.purpose[1]
      ) {
        throw new DerivationError(
          'Bad LNURL-auth derivation purpose', { expected: "m/138'", got: this.path }
        );
      }
    }
  }

  static getName(): string {
    return 'LNURL-Auth';
  }

  /**
   * Get the derivation path of the `hashingKey`.
   *
   * @returns The `hashingKey` path, `m/138'/0`.
   */
  static getHashingKeyPath(): string {
    return "m/138'/0";
  }

  /**
   * Sets the `linkingKey` derivation path of a service domain name.
   *
   * @param hashingKey - The 32-byte private key of the `hashingKey`, as hex or bytes.
   * @param domain - The domain name of the service.
   * @returns The derivation itself.
   */
  fromHashingKey(hashingKey: string | Uint8Array, domain: string): this {
    if (typeof hashingKey !== 'string' && !(hashingKey instanceof Uint8Array)) {
      throw new DerivationError(
        'Bad hashing key instance', { expected: ['string', 'Uint8Array'], got: typeof hashingKey }
      );
    }
    if (typeof domain !== 'string') {
      throw new DerivationError('Bad domain instance', { expected: 'string', got: typeof domain });
    }
    if (!domain) {
      throw new DerivationError('Domain name is required');
    }
    if (typeof hashingKey === 'string' && !/^(0x)?([0-9a-fA-F]{2})*$/.test(hashingKey)) {
      throw new DerivationError('Bad hashing key, it must be a hex string or bytes');
    }

    const key = getBytes(hashingKey);
    if (key.length !== 32) {
      throw new DerivationError('Bad hashing key length', { expected: 32, got: key.length });
    }

    const digest = hmacSha256(key, new TextEncoder().encode(domain));
    const view = new DataView(digest.buffer, digest.byteOffset, digest.byteLength);
    const [ path, indexes, derivations ] = normalizeDerivation(undefined, [
      this.purpose[0] + 0x80000000, ...[0, 4, 8, 12].map((offset: number) => view.getUint32(offset, false))
    ]);
    this.path = path;
    this.indexes = indexes;
    this.derivations = derivations;
    return this;
  }

  /**
   * Resets the derivation path to the `hashingKey` path `m/138'/0`.
   *
   * @returns The derivation itself.
   */
  clean(): this {
    const [ path, indexes, derivations ] = normalizeDerivation(
      LNURLAuthDerivation.getHashingKeyPath(), undefined
    );
    this.path = path;
    this.indexes = indexes;
    this.derivations = derivations;
    return this;
  }

  getPurpose(): number {
    return this.purpose[0];
  }
}
