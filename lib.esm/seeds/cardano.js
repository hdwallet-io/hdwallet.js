// SPDX-License-Identifier: MIT
import { encode } from 'cbor2';
import { Seed } from './seed.js';
import { BIP39Seed } from './bip39.js';
import { Cardano } from '../cryptocurrencies/index.js';
import { BIP39Entropy } from '../entropies/index.js';
import { BIP39Mnemonic } from '../mnemonics/index.js';
import { blake2b256 } from '../crypto.js';
import { bytesToString, hexToBytes } from '../utils.js';
import { MnemonicError, SeedError } from '../exceptions.js';
/**
 * Represents a Cardano seed generator, supporting multiple
 * derivation standards including Byron (Icarus, Ledger, Legacy)
 * and Shelley (Icarus, Ledger).
 */
export class CardanoSeed extends Seed {
    static lengths = [
        32, // Byron-Icarus and Shelly-Icarus
        128, // Byron-Ledger and Shelly-Ledger
        64 // Byron-Legacy
    ];
    static icarusLengths = BIP39Entropy.strengths.map((strength) => strength / 4);
    /**
     * Creates a new instance of CardanoSeed.
     *
     * @param {string} seed - The hexadecimal seed string.
     * @param {SeedOptionsInterface} [options={ cardanoType: Cardano.TYPES.BYRON_ICARUS }] - Optional seed configuration including the Cardano type.
     * @throws {SeedError} If the provided cardanoType is invalid.
     */
    constructor(seed, options = {
        cardanoType: Cardano.TYPES.BYRON_ICARUS
    }) {
        if (options.cardanoType && !Cardano.TYPES.isCardanoType(options.cardanoType)) {
            throw new SeedError('Invalid Cardano type', {
                expected: Cardano.TYPES.getCardanoTypes(), got: options.cardanoType
            });
        }
        super(seed, options);
    }
    /**
     * Returns the name of this seed type.
     *
     * @returns {string} The string `"Cardano"`.
     */
    static getName() {
        return 'Cardano';
    }
    /**
     * Checks if the given seed is valid.
     *
     * @param {string} seed - Hex string representing seed.
     * @param {string} [cardanoType=Cardano.TYPES.BYRON_ICARUS] - The type of Cardano seed.
     * @returns {boolean} True if is valid, false otherwise.
     * @throws {SeedError} If the Cardano type is invalid.
     */
    static isValid(seed, cardanoType = Cardano.TYPES.BYRON_ICARUS) {
        if (typeof seed !== 'string' || !/^[0-9a-fA-F]+$/.test(seed)) {
            return false;
        }
        if (cardanoType === Cardano.TYPES.BYRON_ICARUS || cardanoType === Cardano.TYPES.SHELLEY_ICARUS) {
            // The seed is the BIP39 entropy, its length depends on the number of mnemonic words
            return this.icarusLengths.includes(seed.length);
        }
        else if (cardanoType === Cardano.TYPES.BYRON_LEDGER || cardanoType === Cardano.TYPES.SHELLEY_LEDGER) {
            return seed.length === this.lengths[1];
        }
        else if (cardanoType === Cardano.TYPES.BYRON_LEGACY) {
            return seed.length === this.lengths[2];
        }
        throw new SeedError('Invalid Cardano type', {
            expected: Cardano.TYPES.getCardanoTypes(), got: cardanoType
        });
    }
    /**
     * Returns the current Cardano type assigned to this seed instance.
     *
     * @returns {string} The selected Cardano type.
     * @throws {SeedError} If no `cardanoType` is found in the options.
     */
    getCardanoType() {
        if (!this.options?.cardanoType) {
            throw new SeedError('cardanoType is not found');
        }
        return this.options?.cardanoType;
    }
    /**
     * Generates a Cardano seed from a mnemonic phrase, supporting multiple Cardano derivation types.
     *
     * @param {string | Mnemonic} mnemonic - A mnemonic phrase or Mnemonic object.
     * @param {SeedOptionsInterface} [options={ cardanoType: Cardano.TYPES.BYRON_ICARUS }] - Optional parameters including passphrase and cardanoType.
     * @returns {string} A hexadecimal string representing the derived Cardano seed.
     * @throws {MnemonicError} If the mnemonic is invalid.
     * @throws {SeedError} If the Cardano type is invalid.
     */
    static fromMnemonic(mnemonic, options = {
        cardanoType: Cardano.TYPES.BYRON_ICARUS
    }) {
        switch (options.cardanoType) {
            case Cardano.TYPES.BYRON_ICARUS:
                return this.generateByronIcarus(mnemonic);
            case Cardano.TYPES.BYRON_LEDGER:
                return this.generateByronLedger(mnemonic, options.passphrase);
            case Cardano.TYPES.BYRON_LEGACY:
                return this.generateByronLegacy(mnemonic);
            case Cardano.TYPES.SHELLEY_ICARUS:
                return this.generateShelleyIcarus(mnemonic);
            case Cardano.TYPES.SHELLEY_LEDGER:
                return this.generateShelleyLedger(mnemonic, options.passphrase);
            default:
                throw new SeedError('Invalid Cardano type', {
                    expected: Cardano.TYPES.getCardanoTypes(), got: options.cardanoType
                });
        }
    }
    /**
     * Generates a Byron-Icarus seed from a valid BIP39 mnemonic.
     *
     * @param {string | Mnemonic} mnemonic - The mnemonic phrase.
     * @returns {string} The derived seed as a hexadecimal string.
     * @throws {MnemonicError} If the mnemonic is invalid.
     */
    static generateByronIcarus(mnemonic) {
        const phrase = typeof mnemonic === 'string' ? mnemonic : mnemonic.getMnemonic();
        if (!BIP39Mnemonic.isValid(phrase)) {
            throw new MnemonicError(`Invalid Cardano mnemonic words`);
        }
        return BIP39Mnemonic.decode(phrase);
    }
    /**
     * Generates a Byron-Ledger seed using PBKDF2-HMAC-SHA512.
     *
     * @param {string | Mnemonic} mnemonic - The mnemonic phrase.
     * @param {string | null} [passphrase] - Optional passphrase for additional entropy.
     * @returns {string} The derived seed as a hexadecimal string.
     */
    static generateByronLedger(mnemonic, passphrase) {
        const phrase = typeof mnemonic === 'string' ? mnemonic : mnemonic.getMnemonic();
        return BIP39Seed.fromMnemonic(phrase, { passphrase: passphrase });
    }
    /**
     * Generates a Byron-Legacy seed by CBOR encoding and hashing the decoded mnemonic.
     *
     * @param {string | Mnemonic} mnemonic - The mnemonic phrase.
     * @returns {string} The derived seed as a hexadecimal string.
     * @throws {MnemonicError} If the mnemonic is invalid.
     */
    static generateByronLegacy(mnemonic) {
        const phrase = typeof mnemonic === 'string' ? mnemonic : mnemonic.getMnemonic();
        if (!BIP39Mnemonic.isValid(phrase)) {
            throw new MnemonicError(`Invalid Cardano mnemonic words`);
        }
        const decoded = BIP39Mnemonic.decode(phrase);
        const rawBytes = hexToBytes(decoded);
        const cborBytes = encode(rawBytes);
        const hash = blake2b256(cborBytes);
        return bytesToString(hash);
    }
    /**
     * Generates a Shelley-Icarus seed (same as Byron-Icarus).
     *
     * @param {string | Mnemonic} mnemonic - The mnemonic phrase.
     * @returns {string} The derived seed as a hexadecimal string.
     */
    static generateShelleyIcarus(mnemonic) {
        return this.generateByronIcarus(mnemonic);
    }
    /**
     * Generates a Shelley-Ledger seed (same as Byron-Ledger).
     *
     * @param {string | Mnemonic} mnemonic - The mnemonic phrase.
     * @param {string | null} [passphrase] - Optional passphrase.
     * @returns {string} The derived seed as a hexadecimal string.
     */
    static generateShelleyLedger(mnemonic, passphrase) {
        return this.generateByronLedger(mnemonic, passphrase);
    }
}
//# sourceMappingURL=cardano.js.map