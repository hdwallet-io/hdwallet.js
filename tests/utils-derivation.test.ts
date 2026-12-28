// SPDX-License-Identifier: MIT

import { DerivationError } from '../src/exceptions';
import { indexesToPath, normalizeDerivation, pathToIndexes } from '../src/utils';

describe('derivation path validation', () => {

  it.each([
    "m/0/2147483648",
    "m/0/2147483648'",
    "m/0/4294967296",
    "m/0/0-2147483648",
    "m/0/0-2147483648'",
    "m////0",
    "m/m/0",
    "m/0//1",
    "m/0/",
    "m/0'1",
    "m/0/-1",
    "m/0/3-3"
  ])('normalizeDerivation rejects %s', (path) => {
    expect(() => normalizeDerivation(path)).toThrow(DerivationError);
  });

  it.each([
    "m/0/2147483648",
    "m/0/2147483648'",
    "m/0/4294967296",
    "m////0",
    "m/m/0",
    "m/0'1",
    "m/0/-1"
  ])('pathToIndexes rejects %s', (path) => {
    expect(() => pathToIndexes(path)).toThrow(DerivationError);
  });

  it('accepts the boundary indexes', () => {
    const [path, indexes, derivations] = normalizeDerivation("m/2147483647/2147483647'");
    expect(path).toBe("m/2147483647/2147483647'");
    expect(indexes).toEqual([0x7FFFFFFF, 0xFFFFFFFF]);
    expect(derivations).toEqual([[0x7FFFFFFF, false], [0x7FFFFFFF, true]]);
    expect(pathToIndexes("m/2147483647/2147483647'")).toEqual([0x7FFFFFFF, 0xFFFFFFFF]);
    expect(indexesToPath([0x7FFFFFFF, 0xFFFFFFFF])).toBe("m/2147483647/2147483647'");
    expect(() => indexesToPath([-1])).toThrow(DerivationError);
    expect(() => indexesToPath([0x100000000])).toThrow(DerivationError);
  });

  it('keeps ranges working', () => {
    expect(normalizeDerivation("m/0'/1-3")).toEqual(["m/0'/3", [0x80000000, 3], [[0, true], [1, 3, false]]]);
  });
});
