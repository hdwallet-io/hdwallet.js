// SPDX-License-Identifier: MIT

import {
  P2WPKHAddress, P2WSHAddress, P2TRAddress, CosmosAddress, AvalancheAddress,
  InjectiveAddress, ZilliqaAddress, MultiversXAddress, CardanoAddress
} from '../../src/addresses';
import { AddressError } from '../../src/exceptions';
import { convertBits } from '../../src/libs/bech32';

const SECP256K1_PUBLIC_KEY = '0374a436044b4904bbd7a074b098d65fad39fc5b66f28da8440f10dbcf86568429';
const ED25519_PUBLIC_KEY = '00d14696583ee9144878635b557d515a502b04366818dfe7765737746b4f57978d';

// Invalid SegWit addresses of BIP-350 (which extends the list of BIP-173), see:
// https://github.com/bitcoin/bips/blob/master/bip-0350.mediawiki#test-vectors-for-v0-v16-native-segregated-witness-addresses
const INVALID_SEGWIT_ADDRESSES: string[] = [
  'tc1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vq5zuyut', // Invalid human-readable part
  'bc1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vqh2y7hd', // Bech32 instead of Bech32m
  'tb1z0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vqglt7rf', // Bech32 instead of Bech32m
  'BC1S0XLXVLHEMJA6C4DQV22UAPCTQUPFHLXM9H8Z3K2E72Q4K9HCZ7VQ54WELL', // Bech32 instead of Bech32m
  'bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kemeawh', // Bech32m instead of Bech32
  'tb1q0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vq24jc47', // Bech32m instead of Bech32
  'bc1p38j9r5y49hruaue7wxjce0updqjuyyx0kh56v8s25huc6995vvpql3jow4', // Invalid character in checksum
  'BC130XLXVLHEMJA6C4DQV22UAPCTQUPFHLXM9H8Z3K2E72Q4K9HCZ7VQ7ZWS8R', // Invalid witness version
  'bc1pw5dgrnzv', // Invalid program length (1 byte)
  'bc1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7v8n0nx0muaewav253zgeav', // Invalid program length (41 bytes)
  'BC1QR508D6QEJXTDG4Y5R3ZARVARYV98GJ9P', // Invalid program length for witness version 0
  'tb1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vq47Zagq', // Mixed case
  'bc1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7v07qwwzcrf', // Zero padding of more than 4 bits
  'tb1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vpggkg4j', // Non-zero padding in 8-to-5 conversion
  'bc1gmk9yu' // Empty data section
];

// Valid SegWit addresses of BIP-350
const P2WPKH_ADDRESS: [string, string, string] = ['bc', 'BC1QW508D6QEJXTDG4Y5R3ZARVARY0C5XW7KV8F3T4', '751e76e8199196d454941c45d1b3a323f1433bd6'];
const P2WSH_ADDRESSES: [string, string, string][] = [
  ['tb', 'tb1qrp33g0q5c5txsp9arysrx4k6zdkfs4nce4xj0gdcccefvpysxf3q0sl5k7', '1863143c14c5166804bd19203356da136c985678cd4d27a1b8c6329604903262'],
  ['tb', 'tb1qqqqqp399et2xygdj5xreqhjjvcmzhxw4aywxecjdzew6hylgvsesrxh6hy', '000000c4a5cad46221b2a187905e5266362b99d5e91c6ce24d165dab93e86433']
];
const OTHER_WITNESS_VERSION_ADDRESSES: [string, string][] = [
  ['bc', 'bc1pw508d6qejxtdg4y5r3zarvary0c5xw7kw508d6qejxtdg4y5r3zarvary0c5xw7kt5nd6y'], // Version 1, 40 bytes
  ['bc', 'BC1SW50QGDZ25J'], // Version 16, 2 bytes
  ['bc', 'bc1zw508d6qejxtdg4y5r3zarvaryvaxxpcs'], // Version 2, 16 bytes
  ['tb', 'tb1pqqqqp399et2xygdj5xreqhjjvcmzhxw4aywxecjdzew6hylgvsesf3hn0c'], // Version 1, 32 bytes
  ['bc', 'bc1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vqzk5jj0'] // Version 1, 32 bytes
];

const CHARSET = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';

// Bech32 (not Bech32m) encoding of any 5-bit data, also invalid data, to build test addresses
function bech32EncodeRaw(hrp: string, data: number[]): string {
  const polymod = (values: number[]): number => {
    const generators = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3];
    let chk = 1;
    for (const value of values) {
      const top = chk >>> 25;
      chk = ((chk & 0x1ffffff) << 5) ^ value;
      generators.forEach((generator, i) => { if ((top >>> i) & 1) chk ^= generator; });
    }
    return chk >>> 0;
  };
  const expanded = [...hrp].map(c => c.charCodeAt(0) >> 5).concat([0], [...hrp].map(c => c.charCodeAt(0) & 31));
  const mod = polymod([...expanded, ...data, 0, 0, 0, 0, 0, 0]) ^ 1;
  const checksum = [0, 1, 2, 3, 4, 5].map(i => (mod >>> (5 * (5 - i))) & 31);
  return hrp + '1' + [...data, ...checksum].map(d => CHARSET[d]).join('');
}

function invalidChecksum(address: string): string {
  return address.slice(0, -1) + (address.slice(-1) !== 'q' ? 'q' : 'p');
}

describe('SegWit address decoding', () => {

  for (const addressClass of [P2WPKHAddress, P2WSHAddress, P2TRAddress]) {
    it.each(INVALID_SEGWIT_ADDRESSES)(`${addressClass.getName()} rejects %s`, (address: string) => {
      for (const hrp of ['bc', 'tb']) {
        expect(() => addressClass.decode(address, { hrp })).toThrow('Invalid SegWit address');
      }
    });
  }

  it('decodes the witness programs of version 0 addresses', () => {
    const [hrp, address, witnessProgram] = P2WPKH_ADDRESS;
    expect(P2WPKHAddress.decode(address, { hrp })).toBe(witnessProgram);
    for (const [hrp, address, witnessProgram] of P2WSH_ADDRESSES) {
      expect(P2WSHAddress.decode(address, { hrp })).toBe(witnessProgram);
    }
  });

  for (const addressClass of [P2WPKHAddress, P2WSHAddress]) {
    it.each(OTHER_WITNESS_VERSION_ADDRESSES)(`${addressClass.getName()} rejects other witness versions (%s %s)`, (hrp: string, address: string) => {
      expect(() => addressClass.decode(address, { hrp })).toThrow('Invalid witness version');
    });
  }

  it('rejects version 0 programs of the other length', () => {
    const [hrp, address] = P2WPKH_ADDRESS;
    expect(() => P2WSHAddress.decode(address, { hrp })).toThrow('Invalid length (expected: 32, got: 20)');
    for (const [hrp, address] of P2WSH_ADDRESSES) {
      expect(() => P2WPKHAddress.decode(address, { hrp })).toThrow('Invalid length (expected: 20, got: 32)');
    }
  });
});

describe('Bech32 address decoding', () => {

  it.each([
    [P2WPKHAddress, SECP256K1_PUBLIC_KEY],
    [P2WSHAddress, SECP256K1_PUBLIC_KEY],
    [P2TRAddress, SECP256K1_PUBLIC_KEY],
    [CosmosAddress, SECP256K1_PUBLIC_KEY],
    [AvalancheAddress, SECP256K1_PUBLIC_KEY],
    [InjectiveAddress, SECP256K1_PUBLIC_KEY],
    [ZilliqaAddress, SECP256K1_PUBLIC_KEY],
    [MultiversXAddress, ED25519_PUBLIC_KEY]
  ] as [any, string][])('%p rejects an invalid checksum', (addressClass: any, publicKey: string) => {
    const address: string = addressClass.encode(publicKey);
    expect(addressClass.decode(address)).toBeTruthy();
    expect(() => addressClass.decode(invalidChecksum(address))).toThrow(/Invalid (Bech32|SegWit) address/);
  });

  it('rejects invalid Cosmos addresses', () => {
    const address: string = CosmosAddress.encode(SECP256K1_PUBLIC_KEY);
    const data = convertBits(Buffer.from(CosmosAddress.decode(address), 'hex'), 8, 5) as number[];

    for (const invalidAddress of [
      address.replace('cosmos', 'osmo'), // Another human-readable part
      CosmosAddress.encode(SECP256K1_PUBLIC_KEY, { hrp: 'osmo' }), // Valid, but with another human-readable part
      address.slice(0, -1) + address.slice(-1).toUpperCase(), // Mixed case
      bech32EncodeRaw('cosmos', [...data, 1]), // Non-zero padding
      bech32EncodeRaw('cosmos', []) // Empty data
    ]) {
      expect(() => CosmosAddress.decode(invalidAddress)).toThrow('Invalid Bech32 address');
    }
  });

  it('rejects Cardano Shelley addresses with an invalid checksum', () => {
    const address = 'addr1qy56fgzsfwpftatef0sxma2sksyxm7wf9husxazh0ph7n30zmrqdt7aqd5mfa0fs69dzs30svnqrc6v3s62l2nmg0c7q0d0m7j';
    const stakingAddress = 'stake1uy56fgzsfwpftatef0sxma2sksyxm7wf9husxazh0ph7n3g5jc0qy';
    expect(CardanoAddress.decodeShelley(address, 'mainnet')).toBeTruthy();
    expect(CardanoAddress.decodeShelleyStaking(stakingAddress, 'mainnet')).toBeTruthy();

    expect(() => CardanoAddress.decodeShelley(invalidChecksum(address), 'mainnet')).toThrow(AddressError);
    expect(() => CardanoAddress.decodeShelley(invalidChecksum(address), 'mainnet')).toThrow('Invalid Bech32 address');
    expect(() => CardanoAddress.decodeShelleyStaking(invalidChecksum(stakingAddress), 'mainnet')).toThrow('Invalid Bech32 address');
  });
});
