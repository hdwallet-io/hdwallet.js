"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.LNURLAuthDerivation = void 0;
const derivation_js_1 = require("./derivation.js");
const crypto_js_1 = require("../crypto.js");
const utils_js_1 = require("../utils.js");
const exceptions_js_1 = require("../exceptions.js");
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
class LNURLAuthDerivation extends derivation_js_1.Derivation {
    purpose = [138, true];
    hashing = [0, false];
    /**
     * Without options the derivation is the `hashingKey` path `m/138'/0`. With a hashing key and a
     * domain name it is the `linkingKey` path of that service. A path can be given instead to restore
     * a `linkingKey` path which is already known.
     *
     * @param options - `hashingKey` (the 32-byte private key of the hashing key, as hex or bytes) and
     *   `domain` (the domain name of the service), or `path`.
     */
    constructor(options = {}) {
        const fromHashingKey = options.hashingKey !== undefined || options.domain !== undefined;
        if (fromHashingKey && options.path !== undefined) {
            throw new exceptions_js_1.DerivationError("Path can't be used together with hashing key and domain");
        }
        super({ path: fromHashingKey ? undefined : (options.path ?? LNURLAuthDerivation.getHashingKeyPath()) });
        if (fromHashingKey) {
            this.fromHashingKey(options.hashingKey, options.domain);
        }
        else {
            if (this.derivations.length === 0 ||
                this.derivations[0][0] !== this.purpose[0] ||
                this.derivations[0][this.derivations[0].length - 1] !== this.purpose[1]) {
                throw new exceptions_js_1.DerivationError('Bad LNURL-auth derivation purpose', { expected: "m/138'", got: this.path });
            }
        }
    }
    static getName() {
        return 'LNURL-Auth';
    }
    /**
     * Get the derivation path of the `hashingKey`.
     *
     * @returns The `hashingKey` path, `m/138'/0`.
     */
    static getHashingKeyPath() {
        return "m/138'/0";
    }
    /**
     * Sets the `linkingKey` derivation path of a service domain name.
     *
     * @param hashingKey - The 32-byte private key of the `hashingKey`, as hex or bytes.
     * @param domain - The domain name of the service.
     * @returns The derivation itself.
     */
    fromHashingKey(hashingKey, domain) {
        if (typeof hashingKey !== 'string' && !(hashingKey instanceof Uint8Array)) {
            throw new exceptions_js_1.DerivationError('Bad hashing key instance', { expected: ['string', 'Uint8Array'], got: typeof hashingKey });
        }
        if (typeof domain !== 'string') {
            throw new exceptions_js_1.DerivationError('Bad domain instance', { expected: 'string', got: typeof domain });
        }
        if (!domain) {
            throw new exceptions_js_1.DerivationError('Domain name is required');
        }
        if (typeof hashingKey === 'string' && !/^(0x)?([0-9a-fA-F]{2})*$/.test(hashingKey)) {
            throw new exceptions_js_1.DerivationError('Bad hashing key, it must be a hex string or bytes');
        }
        const key = (0, utils_js_1.getBytes)(hashingKey);
        if (key.length !== 32) {
            throw new exceptions_js_1.DerivationError('Bad hashing key length', { expected: 32, got: key.length });
        }
        const digest = (0, crypto_js_1.hmacSha256)(key, new TextEncoder().encode(domain));
        const view = new DataView(digest.buffer, digest.byteOffset, digest.byteLength);
        const [path, indexes, derivations] = (0, utils_js_1.normalizeDerivation)(undefined, [
            this.purpose[0] + 0x80000000, ...[0, 4, 8, 12].map((offset) => view.getUint32(offset, false))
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
    clean() {
        const [path, indexes, derivations] = (0, utils_js_1.normalizeDerivation)(LNURLAuthDerivation.getHashingKeyPath(), undefined);
        this.path = path;
        this.indexes = indexes;
        this.derivations = derivations;
        return this;
    }
    getPurpose() {
        return this.purpose[0];
    }
}
exports.LNURLAuthDerivation = LNURLAuthDerivation;
//# sourceMappingURL=lnurl-auth.js.map