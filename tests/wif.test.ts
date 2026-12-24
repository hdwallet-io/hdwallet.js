// SPDX-License-Identifier: MIT

import { HDWallet } from '../src';
import { Bitcoin } from '../src/cryptocurrencies';
import { WIFError } from '../src/exceptions';
import { BIP32HD } from '../src/hds';
import { checkEncode, encode } from '../src/libs/base58';
import { decodeWIF, privateKeyToWIF, wifToPrivateKey } from '../src/wif';
import { hexToBytes } from '../src/utils';

const PRIVATE_KEY = '0c28fca386c7a227600b2fe50b7cae11ec86d3bf1fbe471be89827e19d72aa1d';
const WIF = '5HueCGU8rMjxEXxiPuD5BDku4MkFqeZyd4dZ1jvhTVqvbTLvyTJ';
const WIF_COMPRESSED = 'KwdMAjGmerYanjeui5SHS7JkmpZvVipYvB2LJGU1ZxJwYvP98617';

describe('WIF', () => {

  it.each([
    [WIF, 'wif'], [WIF_COMPRESSED, 'wif-compressed']
  ])('round trips %s', (wif, wifType) => {
    expect(privateKeyToWIF(PRIVATE_KEY, wifType)).toBe(wif);
    expect(wifToPrivateKey(wif)).toBe(PRIVATE_KEY);
    expect(decodeWIF(wif)[1]).toBe(wifType);
  });

  it.each([WIF, WIF_COMPRESSED])('rejects an invalid checksum of %s', (wif) => {
    // One mistyped character must not silently import another private key
    for (let position = 10; position < wif.length; position++) {
      const typo = wif.slice(0, position) + (wif[position] !== 'A' ? 'A' : 'B') + wif.slice(position + 1);
      expect(() => wifToPrivateKey(typo)).toThrow(WIFError);
      expect(() => new HDWallet(Bitcoin, { hd: BIP32HD }).fromWIF(typo)).toThrow(WIFError);
    }
  });

  it('rejects an invalid compressed suffix', () => {
    const payload = '80' + PRIVATE_KEY;
    expect(decodeWIF(checkEncode(hexToBytes(payload + '01')))[1]).toBe('wif-compressed');
    expect(() => decodeWIF(checkEncode(hexToBytes(payload + '55')))).toThrow(WIFError);
  });

  it('rejects a missing checksum', () => {
    expect(() => decodeWIF(encode(hexToBytes('80' + PRIVATE_KEY + '00000000')))).toThrow(WIFError);
  });
});
