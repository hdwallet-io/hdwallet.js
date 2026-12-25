"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.SLIP39_MNEMONIC_LANGUAGES = exports.SLIP39_MNEMONIC_WORDS = exports.SLIP39Mnemonic = exports.MONERO_MNEMONIC_LANGUAGES = exports.MONERO_MNEMONIC_WORDS = exports.MoneroMnemonic = exports.ELECTRUM_V2_MNEMONIC_TYPES = exports.ELECTRUM_V2_MNEMONIC_LANGUAGES = exports.ELECTRUM_V2_MNEMONIC_WORDS = exports.ElectrumV2Mnemonic = exports.ELECTRUM_V1_MNEMONIC_LANGUAGES = exports.ELECTRUM_V1_MNEMONIC_WORDS = exports.ElectrumV1Mnemonic = exports.BIP39_MNEMONIC_LANGUAGES = exports.BIP39_MNEMONIC_WORDS = exports.BIP39Mnemonic = exports.ALGORAND_MNEMONIC_LANGUAGES = exports.ALGORAND_MNEMONIC_WORDS = exports.AlgorandMnemonic = exports.Mnemonic = exports.MNEMONICS = void 0;
const mnemonic_js_1 = require("./mnemonic.js");
Object.defineProperty(exports, "Mnemonic", { enumerable: true, get: function () { return mnemonic_js_1.Mnemonic; } });
const mnemonic_js_2 = require("./algorand/mnemonic.js");
Object.defineProperty(exports, "AlgorandMnemonic", { enumerable: true, get: function () { return mnemonic_js_2.AlgorandMnemonic; } });
Object.defineProperty(exports, "ALGORAND_MNEMONIC_WORDS", { enumerable: true, get: function () { return mnemonic_js_2.ALGORAND_MNEMONIC_WORDS; } });
Object.defineProperty(exports, "ALGORAND_MNEMONIC_LANGUAGES", { enumerable: true, get: function () { return mnemonic_js_2.ALGORAND_MNEMONIC_LANGUAGES; } });
const mnemonic_js_3 = require("./bip39/mnemonic.js");
Object.defineProperty(exports, "BIP39Mnemonic", { enumerable: true, get: function () { return mnemonic_js_3.BIP39Mnemonic; } });
Object.defineProperty(exports, "BIP39_MNEMONIC_WORDS", { enumerable: true, get: function () { return mnemonic_js_3.BIP39_MNEMONIC_WORDS; } });
Object.defineProperty(exports, "BIP39_MNEMONIC_LANGUAGES", { enumerable: true, get: function () { return mnemonic_js_3.BIP39_MNEMONIC_LANGUAGES; } });
const mnemonic_js_4 = require("./electrum/v1/mnemonic.js");
Object.defineProperty(exports, "ElectrumV1Mnemonic", { enumerable: true, get: function () { return mnemonic_js_4.ElectrumV1Mnemonic; } });
Object.defineProperty(exports, "ELECTRUM_V1_MNEMONIC_WORDS", { enumerable: true, get: function () { return mnemonic_js_4.ELECTRUM_V1_MNEMONIC_WORDS; } });
Object.defineProperty(exports, "ELECTRUM_V1_MNEMONIC_LANGUAGES", { enumerable: true, get: function () { return mnemonic_js_4.ELECTRUM_V1_MNEMONIC_LANGUAGES; } });
const mnemonic_js_5 = require("./electrum/v2/mnemonic.js");
Object.defineProperty(exports, "ElectrumV2Mnemonic", { enumerable: true, get: function () { return mnemonic_js_5.ElectrumV2Mnemonic; } });
Object.defineProperty(exports, "ELECTRUM_V2_MNEMONIC_WORDS", { enumerable: true, get: function () { return mnemonic_js_5.ELECTRUM_V2_MNEMONIC_WORDS; } });
Object.defineProperty(exports, "ELECTRUM_V2_MNEMONIC_LANGUAGES", { enumerable: true, get: function () { return mnemonic_js_5.ELECTRUM_V2_MNEMONIC_LANGUAGES; } });
Object.defineProperty(exports, "ELECTRUM_V2_MNEMONIC_TYPES", { enumerable: true, get: function () { return mnemonic_js_5.ELECTRUM_V2_MNEMONIC_TYPES; } });
const mnemonic_js_6 = require("./monero/mnemonic.js");
Object.defineProperty(exports, "MoneroMnemonic", { enumerable: true, get: function () { return mnemonic_js_6.MoneroMnemonic; } });
Object.defineProperty(exports, "MONERO_MNEMONIC_WORDS", { enumerable: true, get: function () { return mnemonic_js_6.MONERO_MNEMONIC_WORDS; } });
Object.defineProperty(exports, "MONERO_MNEMONIC_LANGUAGES", { enumerable: true, get: function () { return mnemonic_js_6.MONERO_MNEMONIC_LANGUAGES; } });
const mnemonic_js_7 = require("./slip39/mnemonic.js");
Object.defineProperty(exports, "SLIP39Mnemonic", { enumerable: true, get: function () { return mnemonic_js_7.SLIP39Mnemonic; } });
Object.defineProperty(exports, "SLIP39_MNEMONIC_WORDS", { enumerable: true, get: function () { return mnemonic_js_7.SLIP39_MNEMONIC_WORDS; } });
Object.defineProperty(exports, "SLIP39_MNEMONIC_LANGUAGES", { enumerable: true, get: function () { return mnemonic_js_7.SLIP39_MNEMONIC_LANGUAGES; } });
const exceptions_js_1 = require("../exceptions.js");
/**
 * Registry for all supported mnemonic schemes.
 *
 * Provides utility functions to:
 *  - List all available mnemonic names (`getNames`).
 *  - Retrieve classes for each mnemonic (`getClasses`).
 *  - Lookup a specific mnemonic implementation by name (`getMnemonicClass`).
 *  - Validate whether a mnemonic name is supported (`isMnemonic`).
 */
class MNEMONICS {
    /**
     * Internal dictionary mapping mnemonic names to their class implementations.
     */
    static dictionary = {
        [mnemonic_js_2.AlgorandMnemonic.getName()]: mnemonic_js_2.AlgorandMnemonic,
        [mnemonic_js_3.BIP39Mnemonic.getName()]: mnemonic_js_3.BIP39Mnemonic,
        [mnemonic_js_4.ElectrumV1Mnemonic.getName()]: mnemonic_js_4.ElectrumV1Mnemonic,
        [mnemonic_js_5.ElectrumV2Mnemonic.getName()]: mnemonic_js_5.ElectrumV2Mnemonic,
        [mnemonic_js_6.MoneroMnemonic.getName()]: mnemonic_js_6.MoneroMnemonic,
        [mnemonic_js_7.SLIP39Mnemonic.getName()]: mnemonic_js_7.SLIP39Mnemonic
    };
    /**
     * Get the list of all supported mnemonic names.
     *
     * @returns {string[]} Array of mnemonic names, e.g. `["Algorand", "BIP39", "Electrum-V1", "Electrum-V2", "Monero", "SLIP39"]`.
     */
    static getNames() {
        return Object.keys(this.dictionary);
    }
    /**
     * Get the list of all supported mnemonic classes.
     *
     * @returns {typeof Mnemonic[]} Array of mnemonic class constructors.
     */
    static getClasses() {
        return Object.values(this.dictionary);
    }
    /**
     * Lookup a mnemonic class by name.
     *
     * @param {string} name - The mnemonic name to lookup (e.g. `"BIP39"`).
     * @throws {MnemonicError} If the name is invalid or unsupported.
     * @returns {typeof Mnemonic} The corresponding mnemonic class.
     */
    static getMnemonicClass(name) {
        if (!this.isMnemonic(name)) {
            throw new exceptions_js_1.MnemonicError('Invalid Mnemonic name', { expected: this.getNames(), got: name });
        }
        return this.dictionary[name];
    }
    /**
     * Check if a given name corresponds to a supported mnemonic.
     *
     * @param {string} name - The mnemonic name to check.
     * @returns {boolean} `true` if the name is supported, otherwise `false`.
     */
    static isMnemonic(name) {
        return this.getNames().includes(name);
    }
}
exports.MNEMONICS = MNEMONICS;
//# sourceMappingURL=index.js.map