// SPDX-License-Identifier: MIT

import { Mnemonic } from '../mnemonics/index.js';
import { SeedOptionsInterface } from '../interfaces.js';

export class Seed {

  // Valid lengths of the hex seed (`length` is reserved on classes)
  static lengths: number[] = [];

  protected seed: string;
  protected options: SeedOptionsInterface;

  constructor(
    seed: string, options: SeedOptionsInterface = { }
  ) {
    this.seed = seed;
    this.options = options;
  }

  static getName(): string {
    throw new Error("Must override getName()");
  }

  getName(): string {
    return (this.constructor as typeof Seed).getName();
  }

  getSeed(): string {
    return this.seed;
  }

  /**
   * Checks if the given seed is valid.
   *
   * @param seed - Hex string representing seed.
   * @returns {boolean} True if is valid, false otherwise.
   */
  static isValid(seed: string): boolean {
    return typeof seed === 'string' && /^[0-9a-fA-F]+$/.test(seed) && this.lengths.includes(seed.length);
  }

  static fromMnemonic(
    mnemonic: string | Mnemonic, options: SeedOptionsInterface = { }
  ): string {
    throw new Error("Must override fromMnemonic()");
  }
}
