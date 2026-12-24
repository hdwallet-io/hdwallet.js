// SPDX-License-Identifier: MIT

import { Bitcoin, Ethereum, CRYPTOCURRENCIES } from '../src/cryptocurrencies';
import { Info } from '../src/consts';

describe('Info', () => {

  it('keeps the values given to the constructor', () => {
    expect(Bitcoin.INFO.SOURCE_CODE).toBe('https://github.com/bitcoin/bitcoin');
    expect(Bitcoin.INFO.WHITEPAPER).toBe('https://bitcoin.org/bitcoin.pdf');
    expect(Bitcoin.INFO.WEBSITES).toEqual(['https://bitcoin.org']);
    expect(Array.isArray(Ethereum.INFO.WEBSITES)).toBe(true);

    const info = new Info({ SOURCE_CODE: 'source', WEBSITES: ['a', 'b'] });
    expect(info.SOURCE_CODE).toBe('source');
    expect(info.WHITEPAPER).toBeUndefined();
    expect(info.WEBSITES).toEqual(['a', 'b']);
  });

  it('is set for every cryptocurrency', () => {
    for (const cryptocurrency of CRYPTOCURRENCIES.getClasses()) {
      const info = (cryptocurrency as any).INFO;
      expect(Object.keys(info).length).toBeGreaterThan(0);
      // a list, like in python-hdwallet (Triangles has none)
      if (info.WEBSITES !== undefined) {
        expect(Array.isArray(info.WEBSITES)).toBe(true);
      }
    }
  });
});
