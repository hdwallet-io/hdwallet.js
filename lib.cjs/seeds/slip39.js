"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.SLIP39Seed = void 0;
const seed_js_1 = require("./seed.js");
const index_js_1 = require("../mnemonics/index.js");
const exceptions_js_1 = require("../exceptions.js");
/**
 * SLIP39Seed class for the seed recovered from SLIP39 shares.
 *
 * The recovered master secret is used directly as the BIP32 seed, as Trezor and other
 * SLIP39 wallets do, so it is 128, 160, 192, 224, 256 or 512 bits long.
 */
class SLIP39Seed extends seed_js_1.Seed {
    /**
     * Supported seed lengths in hex characters.
     * @type {number[]}
     */
    static lengths = [32, 40, 48, 56, 64, 128];
    /**
     * Get the name of the seed class.
     * @returns {string} `'SLIP39'`.
     */
    static getName() {
        return 'SLIP39';
    }
    /**
     * Recovers the seed from enough SLIP39 shares.
     *
     * @param mnemonic - The shares (one per line, or a list), or a `SLIP39Mnemonic`.
     * @param options - `passphrase` used when the shares were made.
     * @returns {string} The seed as hex.
     */
    static fromMnemonic(mnemonic, options = {}) {
        let shares;
        if (mnemonic instanceof index_js_1.Mnemonic) {
            if (!(mnemonic instanceof index_js_1.SLIP39Mnemonic)) {
                throw new exceptions_js_1.MnemonicError(`Invalid ${this.getName()} mnemonic`, {
                    expected: 'SLIP39Mnemonic', got: mnemonic.getName()
                });
            }
            shares = mnemonic.getShares();
        }
        else {
            shares = mnemonic;
        }
        return index_js_1.SLIP39Mnemonic.decode(shares, { passphrase: options.passphrase ?? '' });
    }
}
exports.SLIP39Seed = SLIP39Seed;
//# sourceMappingURL=slip39.js.map