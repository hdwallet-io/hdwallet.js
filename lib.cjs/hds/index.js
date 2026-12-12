"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.MoneroHD = exports.ElectrumV2HD = exports.ElectrumV1HD = exports.CardanoHD = exports.BIP141HD = exports.BIP86HD = exports.BIP84HD = exports.BIP49HD = exports.BIP44HD = exports.BIP32HD = exports.AlgorandHD = exports.HD = exports.HDS = void 0;
const hd_js_1 = require("./hd.js");
Object.defineProperty(exports, "HD", { enumerable: true, get: function () { return hd_js_1.HD; } });
const exceptions_js_1 = require("../exceptions.js");
const algorand_js_1 = require("./algorand.js");
Object.defineProperty(exports, "AlgorandHD", { enumerable: true, get: function () { return algorand_js_1.AlgorandHD; } });
const bip32_js_1 = require("./bip32.js");
Object.defineProperty(exports, "BIP32HD", { enumerable: true, get: function () { return bip32_js_1.BIP32HD; } });
const bip44_js_1 = require("./bip44.js");
Object.defineProperty(exports, "BIP44HD", { enumerable: true, get: function () { return bip44_js_1.BIP44HD; } });
const bip49_js_1 = require("./bip49.js");
Object.defineProperty(exports, "BIP49HD", { enumerable: true, get: function () { return bip49_js_1.BIP49HD; } });
const bip84_js_1 = require("./bip84.js");
Object.defineProperty(exports, "BIP84HD", { enumerable: true, get: function () { return bip84_js_1.BIP84HD; } });
const bip141_js_1 = require("./bip141.js");
Object.defineProperty(exports, "BIP141HD", { enumerable: true, get: function () { return bip141_js_1.BIP141HD; } });
const bip86_js_1 = require("./bip86.js");
Object.defineProperty(exports, "BIP86HD", { enumerable: true, get: function () { return bip86_js_1.BIP86HD; } });
const cardano_js_1 = require("./cardano.js");
Object.defineProperty(exports, "CardanoHD", { enumerable: true, get: function () { return cardano_js_1.CardanoHD; } });
const v1_js_1 = require("./electrum/v1.js");
Object.defineProperty(exports, "ElectrumV1HD", { enumerable: true, get: function () { return v1_js_1.ElectrumV1HD; } });
const v2_js_1 = require("./electrum/v2.js");
Object.defineProperty(exports, "ElectrumV2HD", { enumerable: true, get: function () { return v2_js_1.ElectrumV2HD; } });
const monero_js_1 = require("./monero.js");
Object.defineProperty(exports, "MoneroHD", { enumerable: true, get: function () { return monero_js_1.MoneroHD; } });
/**
 * Manages and retrieves supported HD wallet classes for multiple blockchain protocols.
 */
class HDS {
    static dictionary = {
        [algorand_js_1.AlgorandHD.getName()]: algorand_js_1.AlgorandHD,
        [bip32_js_1.BIP32HD.getName()]: bip32_js_1.BIP32HD,
        [bip44_js_1.BIP44HD.getName()]: bip44_js_1.BIP44HD,
        [bip49_js_1.BIP49HD.getName()]: bip49_js_1.BIP49HD,
        [bip84_js_1.BIP84HD.getName()]: bip84_js_1.BIP84HD,
        [bip86_js_1.BIP86HD.getName()]: bip86_js_1.BIP86HD,
        [bip141_js_1.BIP141HD.getName()]: bip141_js_1.BIP141HD,
        [cardano_js_1.CardanoHD.getName()]: cardano_js_1.CardanoHD,
        [v1_js_1.ElectrumV1HD.getName()]: v1_js_1.ElectrumV1HD,
        [v2_js_1.ElectrumV2HD.getName()]: v2_js_1.ElectrumV2HD,
        [monero_js_1.MoneroHD.getName()]: monero_js_1.MoneroHD
    };
    /**
     * Returns all registered HD wallet names.
     * @returns {string[]} An array of HD wallet names.
     */
    static getNames() {
        return Object.keys(this.dictionary);
    }
    /**
     * Returns all registered HD wallet classes.
     * @returns {typeof HD[]} An array of HD wallet class constructors.
     */
    static getClasses() {
        return Object.values(this.dictionary);
    }
    /**
     * Retrieves a specific HD wallet class by name.
     * @param {string} name - The HD wallet name to look up.
     * @returns {typeof HD} The corresponding HD wallet class.
     * @throws {BaseError} If the provided name is not a valid HD class.
     */
    static getHDClass(name) {
        if (!this.isHD(name)) {
            throw new exceptions_js_1.BaseError('Invalid HD name', { expected: this.getNames(), got: name });
        }
        return this.dictionary[name];
    }
    /**
     * Checks whether the provided name corresponds to a valid HD wallet class.
     * @param {string} name - The HD wallet name to validate.
     * @returns {boolean} True if the name exists in the dictionary, otherwise false.
     */
    static isHD(name) {
        return this.getNames().includes(name);
    }
}
exports.HDS = HDS;
//# sourceMappingURL=index.js.map