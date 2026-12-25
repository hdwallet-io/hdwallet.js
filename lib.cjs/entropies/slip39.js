"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.SLIP39Entropy = exports.SLIP39_ENTROPY_STRENGTHS = void 0;
const entropy_js_1 = require("./entropy.js");
/**
 * Constants representing the entropy (master secret) strengths for SLIP39.
 * @readonly
 * @enum {number}
 */
exports.SLIP39_ENTROPY_STRENGTHS = {
    ONE_HUNDRED_TWENTY_EIGHT: 128,
    ONE_HUNDRED_SIXTY: 160,
    ONE_HUNDRED_NINETY_TWO: 192,
    TWO_HUNDRED_TWENTY_FOUR: 224,
    TWO_HUNDRED_FIFTY_SIX: 256,
    FIVE_HUNDRED_TWELVE: 512
};
/**
 * SLIP39Entropy class for the master secret that SLIP39 splits into Shamir shares
 * (20, 23, 27, 30, 33 or 59 words each). The recovered master secret is used directly
 * as the BIP32 seed.
 *
 * The 128 to 256-bit strengths match the BIP39 entropy strengths, so a BIP39 mnemonic
 * can be backed up as SLIP39 shares (see `SLIP39Mnemonic.fromBIP39`).
 *
 * This class inherits from the `Entropy` base class, so all base functionality
 * (entropy validation, generation, etc.) is available.
 */
class SLIP39Entropy extends entropy_js_1.Entropy {
    /**
     * Supported entropy strengths for SLIP39.
     * @type {number[]}
     */
    static strengths = [
        exports.SLIP39_ENTROPY_STRENGTHS.ONE_HUNDRED_TWENTY_EIGHT,
        exports.SLIP39_ENTROPY_STRENGTHS.ONE_HUNDRED_SIXTY,
        exports.SLIP39_ENTROPY_STRENGTHS.ONE_HUNDRED_NINETY_TWO,
        exports.SLIP39_ENTROPY_STRENGTHS.TWO_HUNDRED_TWENTY_FOUR,
        exports.SLIP39_ENTROPY_STRENGTHS.TWO_HUNDRED_FIFTY_SIX,
        exports.SLIP39_ENTROPY_STRENGTHS.FIVE_HUNDRED_TWELVE
    ];
    /**
     * Returns the name of the entropy class.
     * @returns {string} The name of the entropy class.
     */
    static getName() {
        return 'SLIP39';
    }
}
exports.SLIP39Entropy = SLIP39Entropy;
//# sourceMappingURL=slip39.js.map