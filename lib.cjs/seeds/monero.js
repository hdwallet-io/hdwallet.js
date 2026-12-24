"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.MoneroSeed = void 0;
const index_js_1 = require("../mnemonics/index.js");
const exceptions_js_1 = require("../exceptions.js");
const seed_js_1 = require("./seed.js");
/**
 * Represents the Monero-specific seed derivation implementation.
 *
 * The `MoneroSeed` class provides functionality for validating and
 * decoding Monero mnemonic phrases into their corresponding seed value.
 *
 * Each Monero seed follows the Monero-specific encoding and decoding scheme.
 */
class MoneroSeed extends seed_js_1.Seed {
    static lengths = [
        32, // 12 and 13 words
        64 // 24 and 25 words
    ];
    /**
     * Returns the name of the seed type.
     *
     * @returns {string} The name `"Monero"`.
     */
    static getName() {
        return 'Monero';
    }
    /**
     * Derives a Monero seed from a given mnemonic phrase.
     *
     * @param {string | Mnemonic} mnemonic - The mnemonic phrase or `Mnemonic` instance.
     * @returns {string} The derived Monero seed as a hexadecimal string.
     * @throws {MnemonicError} If the provided mnemonic phrase is invalid.
     */
    static fromMnemonic(mnemonic) {
        const phrase = typeof mnemonic === 'string' ? mnemonic : mnemonic.getMnemonic();
        if (!index_js_1.MoneroMnemonic.isValid(phrase)) {
            throw new exceptions_js_1.MnemonicError(`Invalid ${this.getName()} mnemonic words`);
        }
        return index_js_1.MoneroMnemonic.decode(phrase);
    }
}
exports.MoneroSeed = MoneroSeed;
//# sourceMappingURL=monero.js.map