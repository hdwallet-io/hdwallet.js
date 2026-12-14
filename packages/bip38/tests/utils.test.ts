// SPDX-License-Identifier: MIT

import { randomBytes } from '@noble/hashes/utils';

import { checkDecode, checkEncode, decode, encode } from '../src/libs/base58';
import { Ripple } from '../src/cryptocurrencies';
import {
  bytesReverse, bytesToInteger, bytesToString, concatBytes, equalBytes, getBytes, integerToBytes
} from '../src/utils';

describe('utils', () => {
  it('converts bytes, hex and integers', () => {
    const bytes = randomBytes(8);
    expect(getBytes(bytes)).toBe(bytes);
    expect(getBytes(bytesToString(bytes))).toEqual(bytes);
    expect(getBytes('0x00ff')).toEqual(new Uint8Array([0x00, 0xff]));
    expect(() => getBytes('xyz')).toThrow(TypeError);
    expect(bytesReverse(new Uint8Array([1, 2, 3]))).toEqual(new Uint8Array([3, 2, 1]));
    expect(bytesToString('')).toBe('');
    expect(bytesToString(new Uint8Array([0x0a, 0xff]))).toBe('0aff');
    expect(bytesToInteger(new Uint8Array([0x01, 0x00]))).toBe(BigInt(256));
    expect(bytesToInteger(new Uint8Array([0x01, 0x00]), 'little')).toBe(BigInt(1));
    expect(integerToBytes(bytesToInteger(bytes), 8)).toEqual(bytes);
    expect(integerToBytes(0x0582)).toEqual(new Uint8Array([0x05, 0x82]));
    expect(integerToBytes(1, 2, 'little')).toEqual(new Uint8Array([0x01, 0x00]));
    expect(() => integerToBytes(-1)).toThrow(RangeError);
    expect(() => integerToBytes(0x1ff, 1)).toThrow(RangeError);
    expect(concatBytes(new Uint8Array([1]), new Uint8Array([2, 3]))).toEqual(new Uint8Array([1, 2, 3]));
    expect(equalBytes(new Uint8Array([1, 2]), new Uint8Array([1, 2]))).toBe(true);
    expect(equalBytes(new Uint8Array([1, 2]), new Uint8Array([1]))).toBe(false);
  });

  it('encodes Base58 with leading zeros and other alphabets', () => {
    const data = new Uint8Array([0, 0, 1, 2, 3, 255]);
    expect(decode(encode(data))).toEqual(data);
    expect(encode(data).startsWith('11')).toBe(true);
    expect(checkDecode(checkEncode(data))).toEqual(data);
    expect(checkDecode(checkEncode(data, Ripple.ALPHABET), Ripple.ALPHABET)).toEqual(data);
    expect(encode(data, Ripple.ALPHABET).startsWith('rr')).toBe(true);
    expect(() => checkDecode(checkEncode(data).slice(0, -1) + '2')).toThrow('Invalid Base58 checksum');
    expect(() => decode('0OIl')).toThrow('Invalid Base58 character');
  });
});
