// SPDX-License-Identifier: MIT

import { EthereumAddress } from './ethereum.js';
import { XinFin } from '../cryptocurrencies/index.js';
import { Address } from './address.js';


/**
 * Class representing a XinFin blockchain address.
 * Inherits from EthereumAddress since XinFin uses Ethereum-compatible addresses (hexadecimal with "0x" prefix).
 * Provides XinFin-specific address prefix for encoding and decoding.
 */
export class XinFinAddress extends EthereumAddress implements Address {

  static addressPrefix: string = XinFin.PARAMS.ADDRESS_PREFIX;

  /**
   * Returns the display name of this address type.
   * @returns {string} The string "XinFin".
   */
  static getName(): string {
    return 'XinFin';
  }
}
