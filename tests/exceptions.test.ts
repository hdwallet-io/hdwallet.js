// SPDX-License-Identifier: MIT

import { BaseError } from '../src/exceptions';

describe('Exceptions', () => {

  it('formats the message with its details, expected and got values', () => {
    class TestError extends BaseError { }

    expect(() => { throw new TestError('Error'); }).toThrow(TestError);
    expect(() => { throw new TestError('Error'); }).toThrow('Error');
    expect(() => { throw new TestError('Error', { detail: 'more_detail' }); }).toThrow('more_detail');
    expect(() => { throw new TestError('Error', { expected: 'value_expect' }); }).toThrow('value_expect');
    expect(() => { throw new TestError('Error', { expected: 'value_expect', got: 'value_got' }); }).toThrow('value_got');
  });
});
