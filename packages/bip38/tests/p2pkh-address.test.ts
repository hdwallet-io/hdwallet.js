// SPDX-License-Identifier: MIT

import { BIP38Error } from '../src/exceptions';
import { P2PKHAddress } from '../src/p2pkh-address';
import { PublicKey } from '../src/secp256k1';
import values from './data/values.json';

const _ = values.p2pkh_address;

describe('P2PKHAddress', () => {
  it('encodes and decodes like python-bip38', () => {
    for (const type of ['compressed', 'uncompressed'] as const) {
      const vector = _[type];
      const options = {
        addressPrefix: parseInt(vector.args.public_key_address_prefix, 16),
        publicKeyType: vector.args.public_key_type as 'compressed' | 'uncompressed'
      };
      expect(P2PKHAddress.encode(vector.public_key, options)).toBe(vector.encode);
      expect(P2PKHAddress.encode(PublicKey.fromBytes(vector.public_key), options)).toBe(vector.encode);
      expect(P2PKHAddress.decode(vector.encode, options)).toBe(vector.decode);
    }
  });

  it('rejects a wrong checksum or prefix', () => {
    const address = _.compressed.encode;
    expect(() => P2PKHAddress.decode(address.slice(0, -1) + (address.endsWith('a') ? 'b' : 'a'))).toThrow(BIP38Error);
    expect(() => P2PKHAddress.decode(address, { addressPrefix: 0x6f })).toThrow('Invalid P2PKH address prefix');
  });
});
