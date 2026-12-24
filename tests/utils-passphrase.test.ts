// SPDX-License-Identifier: MIT

import { generatePassphrase } from '../src/utils';

describe('generatePassphrase', () => {

  it('comes from the CSPRNG, not the predictable Math.random', () => {
    const random = jest.spyOn(Math, 'random').mockReturnValue(0);
    try {
      const first = generatePassphrase();
      expect(generatePassphrase()).not.toBe(first);
      expect(random).not.toHaveBeenCalled();
      expect(first).toHaveLength(32);
      expect(first).toMatch(/^[A-Za-z0-9]+$/);
      expect(generatePassphrase(64)).toHaveLength(64);
    } finally {
      random.mockRestore();
    }
  });

  it('only uses the given characters', () => {
    expect(generatePassphrase(100, 'ab')).toMatch(/^[ab]{100}$/);
  });
});
