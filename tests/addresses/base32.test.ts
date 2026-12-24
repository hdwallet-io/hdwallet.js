// SPDX-License-Identifier: MIT

import {
  AlgorandAddress, FilecoinAddress, InternetComputerAddress, NanoAddress
} from '../../src/addresses';
import { decode, encode, encodeNoPadding } from '../../src/libs/base32';
import { bytesToString } from '../../src/utils';

// Filecoin, TestTrailingBits: https://github.com/filecoin-project/go-address/blob/master/address_test.go
const FILECOIN_ADDRESS = 'f1xpbyy4tkdx5si2bgo37dubc2xwv6fum5tk57mia';
// Algorand, TestAddressChecksumCanonical: https://github.com/algorand/go-algorand/blob/master/data/basics/address_test.go
const ALGORAND_ADDRESS = 'J5YDZLPOHWB5O6MVRHNFGY4JXIQAYYM6NUJWPBSYBBIXH5ENQ4Z5LTJELU';
// Nano: https://github.com/nanocurrency/nano-docs/blob/main/docs/integration-guides/key-management.md
const NANO_ADDRESS = 'nano_1pu7p5n3ghq1i1p4rhmek41f5add1uh34xpb94nkbxe8g4a6x1p69emk8y1d';
// Internet Computer principal of tests/hdwallet/internet-computer.test.ts
const ICP_PRINCIPAL = 'hpikg-6exdt-jn33w-ndty3-fc7jc-tl2lr-buih3-cs3y7-tftkp-sfp62-gqe';

type Decoder = (address: string) => string;

const decodeFilecoin: Decoder = (address) => FilecoinAddress.decode(address, { addressType: 'secp256k1' });
const decodeAlgorand: Decoder = (address) => AlgorandAddress.decode(address);
const decodeICP: Decoder = (address) => InternetComputerAddress.decode(address, { addressType: 'principal' });
const decodeNano: Decoder = (address) => NanoAddress.decode(address);

describe('Base32 addresses', () => {

  it.each([
    ['Filecoin', decodeFilecoin, FILECOIN_ADDRESS],
    ['Algorand', decodeAlgorand, ALGORAND_ADDRESS],
    ['Internet-Computer', decodeICP, ICP_PRINCIPAL],
    ['Nano', decodeNano, NANO_ADDRESS]
  ] as [string, Decoder, string][])('decodes the canonical %s address', (_, decoder: Decoder, address: string) => {
    expect(decoder(address)).toBeTruthy();
  });

  it.each([
    // The unused low bits of the last character are not zero
    ['Filecoin-trailing-bits', decodeFilecoin, FILECOIN_ADDRESS.slice(0, -1) + 'd'],
    ['Algorand-trailing-bits', decodeAlgorand, ALGORAND_ADDRESS.slice(0, -1) + 'V'],
    ['Internet-Computer-trailing-bits', decodeICP, ICP_PRINCIPAL.slice(0, -1) + 'f'],
    // Upper case letters are not in the Filecoin alphabet
    ['Filecoin-upper-case', decodeFilecoin, 'f1' + FILECOIN_ADDRESS.slice(2).toUpperCase()],
    // "S" is not in the Nano alphabet, and was read as "k"
    ['Nano-alphabet', decodeNano, NANO_ADDRESS.replace(/k/g, 'S')]
  ] as [string, Decoder, string][])('rejects the non-canonical address (%s)', (_, decoder: Decoder, address: string) => {
    expect(() => decoder(address)).toThrow(/Invalid Base32 string|not lowercase base32/);
  });

  it('decodes FilecoinAddress without an address type', () => {
    // TestVectorSecp256k1Address: https://github.com/filecoin-project/go-address/blob/master/address_test.go
    const publicKey = (
      '049402fac37e6432a416a3a0ca5426b5185ab3b24f6134efa25ce487c82d2e4e' +
      '13bf452511e0d2245421f8613bc10d72fa216666a96c3bc13920d3ff233fd0bc05'
    );
    const address = 'f15ihq5ibzwki2b4ep2f46avlkrqzhpqgtga7pdrq';
    expect(FilecoinAddress.encode(publicKey)).toBe(address);
    expect(FilecoinAddress.decode(address)).toBe('ea0f0ea039b291a0f08fd179e0556a8c3277c0d3');
  });

  it.each([
    ['RFC-4648', undefined],
    ['Nano', '13456789abcdefghijkmnopqrstuwxyz']
  ] as [string, string | undefined][])('decodes with and without padding (%s)', (_, customAlphabet) => {
    for (let length = 1; length <= 40; length++) {
      const data = bytesToString(Uint8Array.from({ length }, (_, index) => index));
      expect(decode(encode(data, customAlphabet), customAlphabet)).toBe(data);
      expect(decode(encodeNoPadding(data, customAlphabet), customAlphabet)).toBe(data);
    }
  });
});
