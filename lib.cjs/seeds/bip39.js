"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.BIP39Seed = void 0;
const seed_js_1 = require("./seed.js");
const index_js_1 = require("../mnemonics/index.js");
const crypto_js_1 = require("../crypto.js");
const utils_js_1 = require("../utils.js");
const exceptions_js_1 = require("../exceptions.js");
/**
 * BIP39Seed provides functionality for deriving a cryptographic seed
 * from a valid BIP39 mnemonic phrase using PBKDF2 with HMAC-SHA512.
 */
class BIP39Seed extends seed_js_1.Seed {
    static lengths = [128];
    static seedSaltModifier = 'mnemonic';
    static seedPbkdf2Rounds = 2048;
    /**
     * Returns the name of this seed type.
     *
     * @returns {string}
     */
    static getName() {
        return 'BIP39';
    }
    /**
     * Derives a cryptographic seed from a BIP39 mnemonic phrase.
     *
     * @param {string | Mnemonic} mnemonic - The mnemonic phrase or Mnemonic instance.
     * @param {SeedOptionsInterface} [options={}] - Optional derivation parameters.
     * @returns {string} The derived seed as a hexadecimal string.
     */
    static fromMnemonic(mnemonic, options = {}) {
        const phrase = typeof mnemonic === 'string' ? mnemonic : mnemonic.getMnemonic();
        if (!index_js_1.BIP39Mnemonic.isValid(phrase)) {
            throw new exceptions_js_1.MnemonicError(`Invalid ${this.getName()} mnemonic words`);
        }
        // BIP39 hashes the NFKD form of the words, so composed accents and other whitespace give the same seed
        const normalizedPhrase = index_js_1.BIP39Mnemonic.normalize(phrase).join(' ');
        const saltBase = this.seedSaltModifier + (options.passphrase ?? '');
        const salt = saltBase.normalize('NFKD');
        const seedBytes = (0, crypto_js_1.pbkdf2HmacSha512)(normalizedPhrase, salt, this.seedPbkdf2Rounds);
        return (0, utils_js_1.bytesToString)(seedBytes);
    }
}
exports.BIP39Seed = BIP39Seed;
//# sourceMappingURL=bip39.js.map