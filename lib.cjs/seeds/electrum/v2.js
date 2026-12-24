"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.ElectrumV2Seed = void 0;
const seed_js_1 = require("../seed.js");
const index_js_1 = require("../../mnemonics/index.js");
const crypto_js_1 = require("../../crypto.js");
const utils_js_1 = require("../../utils.js");
const exceptions_js_1 = require("../../exceptions.js");
/**
 * Represents an Electrum-V2 seed derived from an Electrum V2 mnemonic phrase.
 *
 * Implements the PBKDF2-HMAC-SHA512 key derivation using the salt "electrum"
 * plus an optional passphrase. Compatible with Standard, Segwit, and 2FA mnemonic types.
 */
class ElectrumV2Seed extends seed_js_1.Seed {
    static lengths = [128];
    static seedSaltModifier = 'electrum';
    static seedPbkdf2Rounds = 2048;
    /**
     * Returns the name of this seed type.
     *
     * @returns {string} The seed name, `'Electrum-V2'`.
     */
    static getName() {
        return 'Electrum-V2';
    }
    /**
     * Derives an Electrum-V2 seed from a given mnemonic.
     *
     * @param {string | Mnemonic} mnemonic - The mnemonic phrase or `Mnemonic` object.
     * @param {SeedOptionsInterface} [options] - Optional parameters including:
     *   - `mnemonicType` (`ELECTRUM_V2_MNEMONIC_TYPES`): The type of Electrum V2 mnemonic.
     *   - `passphrase` (`string`): An optional passphrase for seed derivation.
     *   - `legacy` (`boolean`): Derive the seed the way hdwallet did before it followed Electrum's
     *     `normalize_text`: the words in NFKD and lower case, and the passphrase in NFKD only. Opens
     *     Electrum-V2 mnemonics that earlier versions generated, most Spanish and Chinese ones not
     *     being valid Electrum seeds. Also used when `mnemonic` is an `ElectrumV2Mnemonic` created
     *     with `legacy: true`. Defaults to `false`.
     * @returns {string} The derived Electrum-V2 seed as a hex string.
     * @throws {MnemonicError} If the mnemonic is invalid for the specified type.
     */
    static fromMnemonic(mnemonic, options = {
        mnemonicType: index_js_1.ELECTRUM_V2_MNEMONIC_TYPES.STANDARD
    }) {
        const legacy = options.legacy || (mnemonic instanceof index_js_1.ElectrumV2Mnemonic && mnemonic.getLegacy());
        const phrase = typeof mnemonic === 'string' ? mnemonic : mnemonic.getMnemonic();
        if (!index_js_1.ElectrumV2Mnemonic.isValid(phrase, { mnemonicType: options.mnemonicType, legacy: legacy })) {
            throw new exceptions_js_1.MnemonicError(`Invalid ${this.getName()} mnemonic words`);
        }
        let password, salt;
        if (legacy) {
            password = index_js_1.ElectrumV2Mnemonic.normalize(phrase).join(' ');
            salt = (this.seedSaltModifier + (options.passphrase ?? '')).normalize('NFKD');
        }
        else {
            password = index_js_1.ElectrumV2Mnemonic.normalizeText(phrase);
            salt = this.seedSaltModifier + index_js_1.ElectrumV2Mnemonic.normalizeText(options.passphrase ?? '');
        }
        const seedBytes = (0, crypto_js_1.pbkdf2HmacSha512)(password, salt, this.seedPbkdf2Rounds);
        return (0, utils_js_1.bytesToString)(seedBytes);
    }
    /**
     * Retrieves the mnemonic type from the seed options.
     *
     * @returns {string} The mnemonic type (e.g., `'standard'`, `'segwit'`, `'2fa'`).
     * @throws {SeedError} If the mnemonic type is not set.
     */
    getMnemonicType() {
        if (!this.options?.mnemonicType) {
            throw new exceptions_js_1.SeedError('mnemonicType is not found');
        }
        return this.options?.mnemonicType;
    }
}
exports.ElectrumV2Seed = ElectrumV2Seed;
//# sourceMappingURL=v2.js.map