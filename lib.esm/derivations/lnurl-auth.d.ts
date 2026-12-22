import { Derivation } from './derivation.js';
import { DerivationOptionsInterface } from '../interfaces.js';
import { DerivationType } from '../types.js';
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
export declare class LNURLAuthDerivation extends Derivation {
    protected purpose: DerivationType;
    protected hashing: DerivationType;
    /**
     * Without options the derivation is the `hashingKey` path `m/138'/0`. With a hashing key and a
     * domain name it is the `linkingKey` path of that service. A path can be given instead to restore
     * a `linkingKey` path which is already known.
     *
     * @param options - `hashingKey` (the 32-byte private key of the hashing key, as hex or bytes) and
     *   `domain` (the domain name of the service), or `path`.
     */
    constructor(options?: DerivationOptionsInterface);
    static getName(): string;
    /**
     * Get the derivation path of the `hashingKey`.
     *
     * @returns The `hashingKey` path, `m/138'/0`.
     */
    static getHashingKeyPath(): string;
    /**
     * Sets the `linkingKey` derivation path of a service domain name.
     *
     * @param hashingKey - The 32-byte private key of the `hashingKey`, as hex or bytes.
     * @param domain - The domain name of the service.
     * @returns The derivation itself.
     */
    fromHashingKey(hashingKey: string | Uint8Array, domain: string): this;
    /**
     * Resets the derivation path to the `hashingKey` path `m/138'/0`.
     *
     * @returns The derivation itself.
     */
    clean(): this;
    getPurpose(): number;
}
//# sourceMappingURL=lnurl-auth.d.ts.map