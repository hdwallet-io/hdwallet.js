// SPDX-License-Identifier: MIT

import { ENTROPIES, SLIP39Entropy, SLIP39_ENTROPY_STRENGTHS } from '../../src/entropies';
import { EntropyError } from '../../src/exceptions';

describe('SLIP39Entropy', () => {

  it('is registered with the SLIP39 strengths', () => {
    expect(SLIP39Entropy.getName()).toBe('SLIP39');
    expect(ENTROPIES.getEntropyClass('SLIP39')).toBe(SLIP39Entropy);
    expect(SLIP39Entropy.strengths).toEqual([128, 160, 192, 224, 256, 512]);
    expect(SLIP39_ENTROPY_STRENGTHS.FIVE_HUNDRED_TWELVE).toBe(512);
  });

  it.each([128, 160, 192, 224, 256, 512])('generates and wraps %i-bit entropy', (strength: number) => {
    const hex = SLIP39Entropy.generate(strength);
    expect(hex.length).toBe(strength / 4);
    expect(SLIP39Entropy.isValid(hex)).toBe(true);
    const entropy = new SLIP39Entropy(hex);
    expect(entropy.getEntropy()).toBe(hex);
    expect(entropy.getStrength()).toBe(strength);
    expect(entropy.getName()).toBe('SLIP39');
  });

  it('rejects unsupported strengths', () => {
    expect(() => new SLIP39Entropy('00'.repeat(17))).toThrow(EntropyError);
    expect(() => SLIP39Entropy.generate(136)).toThrow();
    expect(SLIP39Entropy.isValid('00'.repeat(33))).toBe(false);
  });
});
