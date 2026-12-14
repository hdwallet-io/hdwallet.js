// SPDX-License-Identifier: MIT

import { Bitcoin } from '../src/cryptocurrencies';
import { NetworkError, Secp256k1Error, WIFError } from '../src/exceptions';
import { decodeWIF, encodeWIF, getWIFChecksum, getWIFType, privateKeyToWIF, wifToPrivateKey } from '../src/wif';
import { bytesToString } from '../src/utils';
import values from './data/values.json';

const _ = values.wif;
type Network = keyof typeof _.compressed.wif;

describe('wif', () => {
  it('encodes and decodes like python-bip38 on every Bitcoin network', () => {
    for (const network of Object.keys(Bitcoin.NETWORKS) as Network[]) {
      const prefix = Bitcoin.NETWORKS[network].wifPrefix;
      const [uncompressed, compressed] = encodeWIF(_.private_key, prefix);
      expect(uncompressed).toBe(_.uncompressed.wif[network]);
      expect(compressed).toBe(_.compressed.wif[network]);

      for (const type of ['compressed', 'uncompressed'] as const) {
        const [privateKey, wifType, checksum] = decodeWIF(_[type].wif[network], prefix);
        expect(bytesToString(privateKey)).toBe(_.private_key);
        expect(wifType).toBe(_[type].wif_type);
        expect(bytesToString(checksum)).toBe(_[type].wif_checksum[network]);
      }
    }
  });

  it('converts with a cryptocurrency and network', () => {
    expect(privateKeyToWIF(_.private_key, 'wif')).toBe(_.uncompressed.wif.mainnet);
    expect(privateKeyToWIF(_.private_key)).toBe(_.compressed.wif.mainnet);
    expect(privateKeyToWIF(_.private_key, 'wif-compressed', Bitcoin, 'testnet')).toBe(_.compressed.wif.testnet);
    expect(wifToPrivateKey(_.compressed.wif.mainnet)).toBe(_.private_key);
    expect(getWIFType(_.uncompressed.wif.testnet, Bitcoin, 'testnet')).toBe('wif');
    expect(getWIFChecksum(_.compressed.wif.mainnet)).toBe(_.compressed.wif_checksum.mainnet);
  });

  it('rejects wrong keys, types, networks and WIFs', () => {
    expect(() => encodeWIF('00')).toThrow(Secp256k1Error);
    expect(() => privateKeyToWIF(_.private_key, 'wif-wrong' as any)).toThrow(WIFError);
    expect(() => privateKeyToWIF(_.private_key, 'wif', Bitcoin, 'fake')).toThrow(NetworkError);
    expect(() => wifToPrivateKey(_.compressed.wif.mainnet, Bitcoin, 'testnet')).toThrow(WIFError);
    expect(() => wifToPrivateKey(_.compressed.wif.mainnet.slice(0, -1) + 'Q')).toThrow(WIFError);
  });
});
