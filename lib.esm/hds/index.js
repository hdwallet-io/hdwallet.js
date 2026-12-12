// SPDX-License-Identifier: MIT
import { HD } from './hd.js';
import { BaseError } from '../exceptions.js';
import { AlgorandHD } from './algorand.js';
import { BIP32HD } from './bip32.js';
import { BIP44HD } from './bip44.js';
import { BIP49HD } from './bip49.js';
import { BIP84HD } from './bip84.js';
import { BIP141HD } from './bip141.js';
import { BIP86HD } from './bip86.js';
import { CardanoHD } from './cardano.js';
import { ElectrumV1HD } from './electrum/v1.js';
import { ElectrumV2HD } from './electrum/v2.js';
import { MoneroHD } from './monero.js';
/**
 * Manages and retrieves supported HD wallet classes for multiple blockchain protocols.
 */
export class HDS {
    static dictionary = {
        [AlgorandHD.getName()]: AlgorandHD,
        [BIP32HD.getName()]: BIP32HD,
        [BIP44HD.getName()]: BIP44HD,
        [BIP49HD.getName()]: BIP49HD,
        [BIP84HD.getName()]: BIP84HD,
        [BIP86HD.getName()]: BIP86HD,
        [BIP141HD.getName()]: BIP141HD,
        [CardanoHD.getName()]: CardanoHD,
        [ElectrumV1HD.getName()]: ElectrumV1HD,
        [ElectrumV2HD.getName()]: ElectrumV2HD,
        [MoneroHD.getName()]: MoneroHD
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
            throw new BaseError('Invalid HD name', { expected: this.getNames(), got: name });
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
export { HD, AlgorandHD, BIP32HD, BIP44HD, BIP49HD, BIP84HD, BIP86HD, BIP141HD, CardanoHD, ElectrumV1HD, ElectrumV2HD, MoneroHD };
//# sourceMappingURL=index.js.map