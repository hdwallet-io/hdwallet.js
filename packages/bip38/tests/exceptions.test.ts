// SPDX-License-Identifier: MIT

import { BIP38Error, CryptocurrencyError, NetworkError, PassphraseError, Secp256k1Error, WIFError } from '../src';

describe('exceptions', () => {

  class TestError extends BIP38Error { }

  it('formats the message, expected, got and detail', () => {
    expect(new TestError('Error').message).toBe('Error');
    expect(new TestError('Error', { detail: 'more_detail' }).message).toBe('Error more_detail');
    expect(new TestError('Error', { expected: 'value_expect' }).message).toBe('Error, (expected: value_expect)');
    expect(new TestError('Error', { expected: 'value_expect', got: 'value_got' }).message)
      .toBe("Error, (expected: value_expect | got: 'value_got')");
    expect(new TestError('Error', { expected: ['a', 'b'], got: 'c', detail: 'more_detail' }).message)
      .toBe("Error, (expected: 'a', 'b' | got: 'c') more_detail");
  });

  it('names each error after its class and keeps the hierarchy', () => {
    for (const ErrorClass of [CryptocurrencyError, NetworkError, PassphraseError, Secp256k1Error, WIFError]) {
      const error = new ErrorClass('Error');
      expect(error).toBeInstanceOf(BIP38Error);
      expect(error).toBeInstanceOf(Error);
      expect(error.name).toBe(ErrorClass.name);
    }
  });
});
