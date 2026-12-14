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
/** A cryptocurrency class that is not valid, or does not support BIP38. */
class CryptocurrencyError extends BIP38Error {
}
exports.CryptocurrencyError = CryptocurrencyError;
/** A network the cryptocurrency does not have. */
class NetworkError extends BIP38Error {
}
exports.NetworkError = NetworkError;
/** A secp256k1 key or point that is not valid. */
class Secp256k1Error extends BIP38Error {
}
exports.Secp256k1Error = Secp256k1Error;
/** A Wallet Import Format (WIF) key, encrypted WIF or WIF type that is not valid. */
class WIFError extends BIP38Error {
}
exports.WIFError = WIFError;
/** A wrong passphrase, or an intermediate code (passphrase...) that is not valid. */
class PassphraseError extends BIP38Error {
}
exports.PassphraseError = PassphraseError;
//# sourceMappingURL=exceptions.js.map