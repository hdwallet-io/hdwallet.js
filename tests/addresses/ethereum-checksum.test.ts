// SPDX-License-Identifier: MIT

import { EthereumAddress } from '../../src/addresses';

describe('EthereumAddress EIP-55 checksum', () => {

  it('gives every letter the case of the checksum, lower case included', () => {
    const address = '0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed';
    expect(EthereumAddress.checksumEncode(address.slice(2).toLowerCase())).toBe(address.slice(2));
    expect(EthereumAddress.checksumEncode(address.slice(2).toUpperCase())).toBe(address.slice(2));
    expect(EthereumAddress.decode(address)).toBe('5aaeb6053f3e94c9b9a09f33669435e7ef1beaed');
  });

  it.each([
    '0x5AAeb6053F3E94C9b9A09f33669435E7Ef1BeAed',  // 'a' -> 'A', a lower case letter in upper case
    '0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeA8d'   // 'e' -> '8', a different address
  ])('rejects %s', (invalid: string) => {
    expect(() => EthereumAddress.decode(invalid)).toThrow('Invalid checksum encode');
    expect(EthereumAddress.decode(invalid, { skipChecksumEncode: true })).toBe(invalid.slice(2).toLowerCase());
  });
});
