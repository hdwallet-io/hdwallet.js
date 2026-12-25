// SPDX-License-Identifier: MIT

import { Seed } from './seed.js';
import { Mnemonic, SLIP39Mnemonic } from '../mnemonics/index.js';
import { MnemonicError } from '../exceptions.js';
import { SeedOptionsInterface } from '../interfaces.js';

/**
 * SLIP39Seed class for the seed recovered from SLIP39 shares.
 *
 * The recovered master secret is used directly as the BIP32 seed, as Trezor and other
 * SLIP39 wallets do, so it is 128, 160, 192, 224, 256 or 512 bits long.
 */
export class SLIP39Seed extends Seed {

  /**
   * Supported seed lengths in hex characters.
   * @type {number[]}
   */
  static lengths: number[] = [32, 40, 48, 56, 64, 128];

  /**
   * Get the name of the seed class.
   * @returns {string} `'SLIP39'`.
   */
  static getName(): string {
    return 'SLIP39';
  }

  /**
   * Recovers the seed from enough SLIP39 shares.
   *
   * @param mnemonic - The shares (one per line, or a list), or a `SLIP39Mnemonic`.
   * @param options - `passphrase` used when the shares were made.
   * @returns {string} The seed as hex.
   */
  static fromMnemonic(
    mnemonic: string | string[] | Mnemonic, options: SeedOptionsInterface = { }
  ): string {
    let shares: string | string[];
    if (mnemonic instanceof Mnemonic) {
      if (!(mnemonic instanceof SLIP39Mnemonic)) {
        throw new MnemonicError(`Invalid ${this.getName()} mnemonic`, {
          expected: 'SLIP39Mnemonic', got: mnemonic.getName()
        });
      }
      shares = mnemonic.getShares();
    } else {
      shares = mnemonic;
    }
    return SLIP39Mnemonic.decode(shares, { passphrase: options.passphrase ?? '' });
  }
}
