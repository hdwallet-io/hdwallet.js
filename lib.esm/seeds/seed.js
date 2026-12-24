// SPDX-License-Identifier: MIT
export class Seed {
    // Valid lengths of the hex seed (`length` is reserved on classes)
    static lengths = [];
    seed;
    options;
    constructor(seed, options = {}) {
        this.seed = seed;
        this.options = options;
    }
    static getName() {
        throw new Error("Must override getName()");
    }
    getName() {
        return this.constructor.getName();
    }
    getSeed() {
        return this.seed;
    }
    /**
     * Checks if the given seed is valid.
     *
     * @param seed - Hex string representing seed.
     * @returns {boolean} True if is valid, false otherwise.
     */
    static isValid(seed) {
        return typeof seed === 'string' && /^[0-9a-fA-F]+$/.test(seed) && this.lengths.includes(seed.length);
    }
    static fromMnemonic(mnemonic, options = {}) {
        throw new Error("Must override fromMnemonic()");
    }
}
//# sourceMappingURL=seed.js.map