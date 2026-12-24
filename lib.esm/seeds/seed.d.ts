import { Mnemonic } from '../mnemonics/index.js';
import { SeedOptionsInterface } from '../interfaces.js';
export declare class Seed {
    static lengths: number[];
    protected seed: string;
    protected options: SeedOptionsInterface;
    constructor(seed: string, options?: SeedOptionsInterface);
    static getName(): string;
    getName(): string;
    getSeed(): string;
    /**
     * Checks if the given seed is valid.
     *
     * @param seed - Hex string representing seed.
     * @returns {boolean} True if is valid, false otherwise.
     */
    static isValid(seed: string): boolean;
    static fromMnemonic(mnemonic: string | Mnemonic, options?: SeedOptionsInterface): string;
}
//# sourceMappingURL=seed.d.ts.map