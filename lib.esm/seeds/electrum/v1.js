// SPDX-License-Identifier: MIT
import { Seed } from '../seed.js';
import { ElectrumV1Mnemonic } from '../../mnemonics/index.js';
import { sha256 } from '../../crypto.js';
import { bytesToString, concatBytes, toBuffer } from '../../utils.js';
import { MnemonicError } from '../../exceptions.js';
/**
 * Represents the Electrum-V1 seed generation process.
 *
 * This class is responsible for creating a seed from an Electrum-V1 mnemonic phrase.
 * The mnemonic is validated and decoded, and the resulting entropy is hashed iteratively
 * using SHA-256 to derive the final Electrum-V1 seed.
 */
export class ElectrumV1Seed extends Seed {
    static lengths = [64];
    static hashIterationNumber = 10 ** 5;
    /**
     * Returns the name of this seed type.
     *
     * @returns {string} The string `'Electrum-V1'`.
     */
    static getName() {
        return 'Electrum-V1';
    }
    /**
     * Derives an Electrum-V1 seed from a mnemonic phrase.
     *
     * The mnemonic is validated using `ElectrumV1Mnemonic.isValid()`.
     * Then, it is decoded to entropy, and hashed 100,000 times with SHA-256,
     * concatenating the entropy at each step to derive the final seed.
     *
     * @param {string | Mnemonic} mnemonic - The Electrum-V1 mnemonic phrase or a Mnemonic instance.
     * @returns {string} The derived Electrum-V1 seed as a hexadecimal string.
     * @throws {MnemonicError} If the provided mnemonic is invalid.
     */
    static fromMnemonic(mnemonic) {
        const phrase = typeof mnemonic === 'string' ? mnemonic : mnemonic.getMnemonic();
        if (!ElectrumV1Mnemonic.isValid(phrase)) {
            throw new MnemonicError(`Invalid ${this.getName()} mnemonic words`);
        }
        const entropy = ElectrumV1Mnemonic.decode(phrase);
        const entropyBuffer = toBuffer(entropy, 'utf8');
        let entropyHash = entropyBuffer;
        for (let i = 0; i < this.hashIterationNumber; i++) {
            entropyHash = sha256(concatBytes(entropyHash, entropyBuffer));
        }
        return bytesToString(entropyHash);
    }
}
//# sourceMappingURL=v1.js.map