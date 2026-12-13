"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.PassphraseError = exports.WIFError = exports.Secp256k1Error = exports.NetworkError = exports.CryptocurrencyError = exports.BIP38Error = void 0;
/** Base class of every error thrown by @hdwallet/bip38. */
class BIP38Error extends Error {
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
exports.BIP38Error = BIP38Error;
class CryptocurrencyError extends BIP38Error {
}
exports.CryptocurrencyError = CryptocurrencyError;
class NetworkError extends BIP38Error {
}
exports.NetworkError = NetworkError;
class Secp256k1Error extends BIP38Error {
}
exports.Secp256k1Error = Secp256k1Error;
class WIFError extends BIP38Error {
}
exports.WIFError = WIFError;
class PassphraseError extends BIP38Error {
}
exports.PassphraseError = PassphraseError;
//# sourceMappingURL=exceptions.js.map