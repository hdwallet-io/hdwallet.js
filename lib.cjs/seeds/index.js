"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.SLIP39Seed = exports.MoneroSeed = exports.ElectrumV2Seed = exports.ElectrumV1Seed = exports.CardanoSeed = exports.BIP39Seed = exports.AlgorandSeed = exports.Seed = exports.SEEDS = void 0;
const seed_js_1 = require("./seed.js");
Object.defineProperty(exports, "Seed", { enumerable: true, get: function () { return seed_js_1.Seed; } });
const exceptions_js_1 = require("../exceptions.js");
const algorand_js_1 = require("./algorand.js");
Object.defineProperty(exports, "AlgorandSeed", { enumerable: true, get: function () { return algorand_js_1.AlgorandSeed; } });
const bip39_js_1 = require("./bip39.js");
Object.defineProperty(exports, "BIP39Seed", { enumerable: true, get: function () { return bip39_js_1.BIP39Seed; } });
const cardano_js_1 = require("./cardano.js");
Object.defineProperty(exports, "CardanoSeed", { enumerable: true, get: function () { return cardano_js_1.CardanoSeed; } });
const index_js_1 = require("./electrum/index.js");
Object.defineProperty(exports, "ElectrumV1Seed", { enumerable: true, get: function () { return index_js_1.ElectrumV1Seed; } });
Object.defineProperty(exports, "ElectrumV2Seed", { enumerable: true, get: function () { return index_js_1.ElectrumV2Seed; } });
const monero_js_1 = require("./monero.js");
Object.defineProperty(exports, "MoneroSeed", { enumerable: true, get: function () { return monero_js_1.MoneroSeed; } });
const slip39_js_1 = require("./slip39.js");
Object.defineProperty(exports, "SLIP39Seed", { enumerable: true, get: function () { return slip39_js_1.SLIP39Seed; } });
/**
 * The SEEDS class acts as a centralized registry for all supported seed types.
 *
 * It provides a unified interface for accessing, validating, and retrieving seed classes
 * (such as Algorand, BIP39, Cardano, Electrum, and Monero).
 *
 * Each seed class implements the `Seed` base class and defines its own derivation logic.
 */
class SEEDS {
    static dictionary = {
        [algorand_js_1.AlgorandSeed.getName()]: algorand_js_1.AlgorandSeed,
        [bip39_js_1.BIP39Seed.getName()]: bip39_js_1.BIP39Seed,
        [cardano_js_1.CardanoSeed.getName()]: cardano_js_1.CardanoSeed,
        [index_js_1.ElectrumV1Seed.getName()]: index_js_1.ElectrumV1Seed,
        [index_js_1.ElectrumV2Seed.getName()]: index_js_1.ElectrumV2Seed,
        [monero_js_1.MoneroSeed.getName()]: monero_js_1.MoneroSeed,
        [slip39_js_1.SLIP39Seed.getName()]: slip39_js_1.SLIP39Seed
    };
    /**
     * Returns the names of all available seed classes.
     *
     * @returns {string[]} Array of seed class names.
     */
    static getNames() {
        return Object.keys(this.dictionary);
    }
    /**
     * Returns all seed class constructors.
     *
     * @returns {typeof Seed[]} Array of seed class constructors.
     */
    static getClasses() {
        return Object.values(this.dictionary);
    }
    /**
     * Retrieves a specific seed class by name.
     *
     * @param {string} name - The name of the seed class.
     * @returns {typeof Seed} The corresponding seed class.
     * @throws {SeedError} If the provided seed name is invalid.
     */
    static getSeedClass(name) {
        if (!this.isSeed(name)) {
            throw new exceptions_js_1.SeedError('Invalid seed name', { expected: this.getNames(), got: name });
        }
        return this.dictionary[name];
    }
    /**
     * Checks if a given name corresponds to a valid registered seed type.
     *
     * @param {string} name - The seed name to check.
     * @returns {boolean} `true` if valid, otherwise `false`.
     */
    static isSeed(name) {
        return this.getNames().includes(name);
    }
}
exports.SEEDS = SEEDS;
//# sourceMappingURL=index.js.map