// SPDX-License-Identifier: MIT

import { doubleSha256, getChecksum, hash160, ripemd160, sha256 } from '../src/crypto';
import { getBytes } from '../src/utils';
import values from './data/values.json';

const _ = values.crypto;

describe('crypto', () => {
  it('hashes like python-bip38', () => {
    expect(ripemd160(_.data)).toEqual(getBytes(_.ripemd160));
    expect(sha256(_.data)).toEqual(getBytes(_.sha256));
    expect(doubleSha256(_.data)).toEqual(getBytes(_.double_sha256));
    expect(getChecksum(_.data)).toEqual(getBytes(_.get_checksum));
    expect(hash160(_.data)).toEqual(getBytes(_.hash160));
  });

  it('takes bytes as well as hex', () => {
    expect(sha256(getBytes(_.data))).toEqual(sha256(_.data));
  });
});
