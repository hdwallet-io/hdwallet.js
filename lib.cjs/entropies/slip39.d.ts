import { Entropy } from './entropy.js';
/**
 * Constants representing the entropy (master secret) strengths for SLIP39.
 * @readonly
 * @enum {number}
 */
export declare const SLIP39_ENTROPY_STRENGTHS: {
    readonly ONE_HUNDRED_TWENTY_EIGHT: 128;
    readonly ONE_HUNDRED_SIXTY: 160;
    readonly ONE_HUNDRED_NINETY_TWO: 192;
    readonly TWO_HUNDRED_TWENTY_FOUR: 224;
    readonly TWO_HUNDRED_FIFTY_SIX: 256;
    readonly FIVE_HUNDRED_TWELVE: 512;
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
export declare class SLIP39Entropy extends Entropy {
    /**
     * Supported entropy strengths for SLIP39.
     * @type {number[]}
     */
    static strengths: (256 | 128 | 160 | 192 | 224 | 512)[];
    /**
     * Returns the name of the entropy class.
     * @returns {string} The name of the entropy class.
     */
    static getName(): string;
}
//# sourceMappingURL=slip39.d.ts.map