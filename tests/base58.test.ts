// SPDX-License-Identifier: MIT

import { checksumEncode, checkEncode, checkDecode, decode, encode } from '../src/libs/base58';
import { sha256, sha3_256, ripemd160, keccak256 } from '../src/crypto';
import { bytesToString, getBytes } from '../src/utils';

const RAW = '0488ade405d5bc481680000000b5b40efbdef2e0a2e8ee6fa9d371f951f93e3b1e3c1b50fb31f9ea36cfc7c88100b9d3f3' +
  '12b38951361597219c8979e177d99349fd0213bac55508c8469d02064f';

const ENCODED_RAW = 'xpub6GzA69ujvGDmXQDwJnCnyDBr5FxBFri57tFBzD1Q3HTUkRRS35eZND12MPL1d7iXT15tLwbKmvxhJDFtExNc7SU' +
  'efgYGNE7xCQan6Cmhp8f';

describe('Base58', () => {

  it('encodes and decodes with and without a checksum', () => {
    expect(checkEncode(getBytes(RAW))).toBe(
      'xprvA3zogeNr5tfUJv9UCkfnc5F7XE7grPzDkfKbBpbnUwvVsd6HVYLJpQgYWCBjXwZw3GdtSVUQ7BDEgmi6MHt4MatV9gDtWuJuGYhYL7nj6aa'
    );
    expect(bytesToString(checkDecode(ENCODED_RAW))).toBe(
      '0488b21e05d5bc481680000000b5b40efbdef2e0a2e8ee6fa9d371f951f93e3b1e3c1b50fb31f9ea36cfc7c88100b9d3' +
      'f312b38951361597219c8979e177d99349fd0213bac55508c8469d02064f'
    );
    expect(decode('111233QC4')).toEqual(new Uint8Array([0x00, 0x00, 0x00, 0x28, 0x7f, 0xb4, 0xcd]));
    expect(encode(decode('111233QC4'))).toBe('111233QC4');
  });

  it('rejects characters outside the Base58 alphabet', () => {
    for (const invalid of ['0', 'O', 'I', 'l', '111233QC0', '2O']) {
      expect(() => decode(invalid)).toThrow('Invalid Base58 character');
    }
    // "...Gz..." and "...H0..." decode to the same value if "0" isn't rejected,
    // so a string with the non Base58 character "0" would pass the checksum check
    const forgedEncodedRaw = ENCODED_RAW.replace('xpub6Gz', 'xpub6H0');
    expect(() => checkDecode(forgedEncodedRaw)).toThrow("Invalid Base58 character '0'");
  });

  it('computes Ethereum address checksums', () => {
    // The Keccak hash of the lower-case hex address, mapped onto the upper/lower case of the address
    const eth = '0xfc2077CA7F403cBECA41B1B0F62D91B5EA631B5E';
    expect(checksumEncode(eth.toLowerCase())).toBe(eth);
  });
});

describe('Hashes', () => {
  // Hashes required by several crypto algorithms, checked against known answers
  const data = new TextEncoder().encode('hello');

  it('computes known hashes of "hello"', () => {
    expect(bytesToString(sha256(data))).toBe('2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824');
    expect(bytesToString(sha3_256(data))).toBe('3338be694f50c5f338814986cdf0686453a888b84f424d792af4b9202398f392');
    expect(bytesToString(ripemd160(data))).toBe('108f07b8382412612c048d07d13f814118445acd');
    expect(bytesToString(keccak256(data))).toBe('1c8aff950685c2ed4bc3174f3472287b56d9517b9c948127319a09a7a36deac8');
  });
});
