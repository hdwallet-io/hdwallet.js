// SPDX-License-Identifier: MIT

import { ADDRESSES, BitcoinCashAddress } from '../../src/addresses';
import { BitcoinCash, BitcoinCashSLP, eCash } from '../../src/cryptocurrencies';
import { HASH_SIZES, cashaddrEncode, cashaddrDecode } from '../../src/libs/cashaddr';

// CashAddr test vectors of the CashAddr specification, extended with the token-aware
// address types of the CashTokens specification (public domain), see tests/data/json/cashaddr.json:
// https://github.com/cashtokens/cashtokens/blob/master/test-vectors/cashaddr.json
const vectors = require('../data/json/cashaddr.json') as {
  payloadSize: number; type: number; cashaddr: string; payload: string;
}[];
const rawVectors = require('../data/json/addresses.json') as {
  ['SLIP10-Secp256k1']: { ['compressed-public-key']: string };
};

const ADDRESS = 'bitcoincash:qr6m7j9njldwwzlg9v7v53unlr4jkmx6eylep8ekg2';
const PUBLIC_KEY_HASH = 'd0922970a0d10b34833d306246258260cc51ffbb';
const CASHADDRS: [any, string, string, string | null][] = [
  [BitcoinCash, 'MAINNET', 'bitcoincash:qrgfy2ts5rgskdyr85cxy339sfsvc50lhv53p906xq', 'bitcoincash:zrgfy2ts5rgskdyr85cxy339sfsvc50lhvnmjmpuen'],
  [BitcoinCash, 'TESTNET', 'bchtest:qrgfy2ts5rgskdyr85cxy339sfsvc50lhvsr9zddpu', 'bchtest:zrgfy2ts5rgskdyr85cxy339sfsvc50lhvhfkurt70'],
  [BitcoinCash, 'REGTEST', 'bchreg:qrgfy2ts5rgskdyr85cxy339sfsvc50lhv2lnrw7z6', 'bchreg:zrgfy2ts5rgskdyr85cxy339sfsvc50lhvd4qaqcaf'],
  [BitcoinCashSLP, 'MAINNET', 'simpleledger:qrgfy2ts5rgskdyr85cxy339sfsvc50lhvc22766c7', null],
  [BitcoinCashSLP, 'TESTNET', 'slptest:qrgfy2ts5rgskdyr85cxy339sfsvc50lhvthzeh6np', null],
  [eCash, 'MAINNET', 'ecash:qrgfy2ts5rgskdyr85cxy339sfsvc50lhvdu4w5qqh', null],
  [eCash, 'TESTNET', 'ectest:qrgfy2ts5rgskdyr85cxy339sfsvc50lhvthtwndrx', null]
];

describe('CashAddr', () => {

  it('encodes and decodes all CashAddr & CashTokens test vectors', () => {
    expect(vectors).toHaveLength(67);
    for (const vector of vectors) {
      const [prefix, address] = vector.cashaddr.split(':');
      const version = (vector.type << 3) | HASH_SIZES.indexOf(vector.payloadSize);
      const payload = Uint8Array.from(Buffer.from(vector.payload, 'hex'));

      expect(cashaddrEncode(prefix, version, payload)).toBe(vector.cashaddr);
      expect(cashaddrDecode(vector.cashaddr)).toEqual([prefix, version, payload]);
      expect(cashaddrDecode(address, prefix)).toEqual([prefix, version, payload]);
      expect(cashaddrDecode(vector.cashaddr.toUpperCase())).toEqual([prefix, version, payload]);
    }
  });

  it.each([
    ['bitcoincash:qr6m7j9njldwwzlg9v7v53unlr4jkmx6eylEP8ekg2', undefined, 'mixed upper and lower case'],
    ['bitcoincash:qr6m7j9njldwwzlg9v7v53unlr4jkmx6eylep8ekgq', undefined, 'checksum'],
    ['qr6m7j9njldwwzlg9v7v53unlr4jkmx6eylep8ekgq', 'bitcoincash', 'checksum'],
    ['qr6m7j9njldwwzlg9v7v53unlr4jkmx6eylep8ekg2', 'bchtest', 'checksum'],
    [ADDRESS, 'bchtest', 'prefix'],
    ['qr6m7j9njldwwzlg9v7v53unlr4jkmx6eylep8ekg2', undefined, 'needs the expected prefix'],
    ['bitcoincash:qr6m7j9njldwwzlg9v7v53unlr4jkmx6eylep8ekgb', undefined, 'characters'],
    ['bitcoincash:', undefined, 'characters']
  ])('rejects invalid address %s', (address, prefix, error) => {
    expect(() => cashaddrDecode(address as string, prefix as string | undefined)).toThrow(error as string);
  });

  it('rejects an invalid version byte or hash size on encode', () => {
    expect(() => cashaddrEncode('bitcoincash', 0x80, new Uint8Array(20))).toThrow('reserved');
    expect(() => cashaddrEncode('bitcoincash', 0x00, new Uint8Array(32))).toThrow('hash size');
  });
});

describe('BitcoinCashAddress', () => {
  const publicKey = rawVectors['SLIP10-Secp256k1']['compressed-public-key'];

  it('encodes and decodes CashAddr addresses on every network', () => {
    expect(BitcoinCashAddress.getName()).toBe('BitcoinCash');
    expect(ADDRESSES.getAddressClass('BitcoinCash')).toBe(BitcoinCashAddress);

    for (const [cryptocurrency, networkName, address, tokenAddress] of CASHADDRS) {
      const network = cryptocurrency.NETWORKS[networkName];
      const options = { hrp: network.HRP, publicKeyAddressPrefix: network.STD_PUBLIC_KEY_ADDRESS_PREFIX };

      expect(BitcoinCashAddress.encode(publicKey, options)).toBe(address);
      expect(BitcoinCashAddress.decode(address, options)).toBe(PUBLIC_KEY_HASH);
      expect(BitcoinCashAddress.decode(address.split(':')[1], options)).toBe(PUBLIC_KEY_HASH);

      if (tokenAddress === null) {
        expect(network.TOKEN_PUBLIC_KEY_ADDRESS_PREFIX).toBeUndefined();
        continue;
      }
      const tokenOptions = { hrp: network.HRP, publicKeyAddressPrefix: network.TOKEN_PUBLIC_KEY_ADDRESS_PREFIX };
      expect(BitcoinCashAddress.encode(publicKey, tokenOptions)).toBe(tokenAddress);
      expect(BitcoinCashAddress.decode(tokenAddress, tokenOptions)).toBe(PUBLIC_KEY_HASH);
    }
  });

  it('rejects wrong prefixes and version bytes', () => {
    const [, , mainnet, tokenMainnet] = CASHADDRS[0];
    const [, , testnet] = CASHADDRS[1];

    expect(() => BitcoinCashAddress.decode(testnet)).toThrow('prefix');
    expect(() => BitcoinCashAddress.decode(mainnet, { hrp: 'bchtest' })).toThrow('prefix');
    expect(() => BitcoinCashAddress.decode(tokenMainnet as string)).toThrow('version byte');
    expect(() => BitcoinCashAddress.decode(mainnet, { publicKeyAddressPrefix: 0x10 })).toThrow('version byte');
    // P2SH CashAddr
    expect(() => BitcoinCashAddress.decode(cashaddrEncode('bitcoincash', 0x08, new Uint8Array(20)))).toThrow('version byte');
    expect(() => BitcoinCashAddress.encode(publicKey, { publicKeyAddressPrefix: 0x6f })).toThrow('P2PKH version byte');
  });
});
