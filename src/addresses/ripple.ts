// SPDX-License-Identifier: MIT

import { P2PKHAddress } from './p2pkh.js';
import { Ripple } from '../cryptocurrencies/index.js';
import { Address } from './address.js';

/**
 * Class representing a Ripple (XRP) address.
 * Extends P2PKHAddress since Ripple addresses are derived from a public key hash
 * and use the Base58Check encoding with a specific alphabet.
 */
export class RippleAddress extends P2PKHAddress implements Address {

  static alphabet: string = Ripple.PARAMS.ALPHABET;

  /**
   * Returns the display name of this address type.
   * @returns {string} Name of the address type ("Ripple").
   */
  static getName(): string {
    return 'Ripple';
  }
}
