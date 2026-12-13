// SPDX-License-Identifier: MIT
/** Base class of every error thrown by @hdwallet/bip38. */
export class BIP38Error extends Error {
    constructor(message, options) {
        const expected = Array.isArray(options?.expected)
            ? options.expected.map((item) => `'${item}'`).join(', ')
            : options?.expected;
        const facts = [];
        if (expected !== undefined)
            facts.push(`expected: ${expected}`);
        if (options?.got !== undefined)
            facts.push(`got: '${options.got}'`);
        super([
            facts.length ? `${message}, (${facts.join(' | ')})` : message, options?.detail
        ].filter(Boolean).join(' '));
        this.name = new.target.name;
    }
}
export class CryptocurrencyError extends BIP38Error {
}
export class NetworkError extends BIP38Error {
}
export class Secp256k1Error extends BIP38Error {
}
export class WIFError extends BIP38Error {
}
export class PassphraseError extends BIP38Error {
}
//# sourceMappingURL=exceptions.js.map