// SPDX-License-Identifier: MIT

import { Bismuth } from '@hdwallet/core/cryptocurrencies';
import { checkDecode } from '@hdwallet/core/libs/base58';
import { getChecksum } from '@hdwallet/core/crypto';

import { BIP38 } from '../src';

jest.setTimeout(300_000);

// Private key and ECDSA addresses from the official Bismuth polysign test vectors:
// https://github.com/bismuthfoundation/polysign/blob/master/tests/test_addresses.py
const PRIVATE_KEY = 'e5b42f3c3fe02e161d42ff4707a174a5715b2badc7d4d3aebbea9081bd9123d5';
const ADDRESSES: Record<string, string> = {
  mainnet: 'Bis1SAk19HCWpDAThwFiaP9xA6zWjzsga7Hog',
  testnet: 'tBisH4YbEridY7Xw2Dv5sP727VA7tV2j5fTk7'
};

const NO_EC_MULTIPLY: Record<string, { wif: string; encryptedWIF: string }> = {
  mainnet: {
    wif: 'L4vE1dNdgKY8bhnVkAd4abAynRfvLoM2f2wPkQsfRRhqpm2a8kCU',
    encryptedWIF: '6PYXL2rNy4RErso257zvtxtGtT8irexToDHMqng7eoCNb9dqfFb5b4Mhbe'
  },
  testnet: {
    wif: 'cVHDUYNV7PEPm9Fm8aSBwug3QeyL1FSij55rrqLAvYMr5W7treVD',
    encryptedWIF: '6PYSQuZPfjJvRNEqkWC6UqVneXFzMubRUoFw9qxG7Bg5RAT5F43Gbivhpq'
  }
};

const EC_MULTIPLY = {
  intermediatePassphrase: 'passphraseb7ruSMxpLXYjC4jcnMmVFrA1T4MhCU2NQJBuAafWDroywY1VE2mKS1LTUAQySa',
  seed: '99241d58245c883896f80843d2846672d7312e6195ca1a6c',
  privateKey: 'f8b13003012f554e859156356a947cbc856181aa14bba74c2b1e7200b3abd702',
  mainnet: {
    encryptedWIF: '6PoGYWNKShFWQpNRyRpAJX9jg5TwQsKcT5t93BrNJSxFk6G9MskVhrAcip',
    confirmationCode: 'cfrm38VX58KJ4bqfZTxTSL1u3Vu8FEbJsZRk9Re5eEEJSeuoBKJSP24FpqAC6HwAD9fXs6SNtVC',
    address: 'Bis1KxWn5mT6ydwJ3dGx9rfdT6xhY3GdCoDgD',
    wif: 'L5Z8qRgAg8a6szjLcKw2jNsPRtV8BdkQNBuJoXrDfxWb2VFahLcC'
  },
  testnet: {
    encryptedWIF: '6PoN4sbWThjbEXptXg3iXSom4YfmwrUuAJmKLy2pjf3ZRQcsY8XDTNYkMN',
    confirmationCode: 'cfrm38VXP8F4p7ZXGvo6CwKt5Nm5YtVNT9jS5kj2ptTPu45kgGM2is6UR5QSGNHXj6TT32TbpXi',
    address: 'tBisArKNBLyDhYJmMuwKSrchQV8JgXRe3apSo',
    wif: 'cVv8JLg27CGN3SCbzjkA6hNT47nXr5r6SE3muxJjB5AbHEMpjGHE'
  }
};

const addressHash = (address: string): Uint8Array => getChecksum(new TextEncoder().encode(address));

describe('Bismuth', () => {

  it.each(['mainnet', 'testnet'])('encrypts and decrypts without EC multiply on %s', (network) => {
    const bip38 = new BIP38(Bismuth, network);
    const encryptedWIF = bip38.encryptSync(NO_EC_MULTIPLY[network].wif, 'TestingOneTwoThree');
    expect(encryptedWIF).toBe(NO_EC_MULTIPLY[network].encryptedWIF);
    // The encrypted key commits to the official Bismuth address
    expect(checkDecode(encryptedWIF).slice(3, 7)).toEqual(addressHash(ADDRESSES[network]));

    const decrypted = bip38.decryptSync(encryptedWIF, 'TestingOneTwoThree', { detail: true });
    expect(decrypted.privateKey).toBe(PRIVATE_KEY);
    expect(decrypted.wif).toBe(NO_EC_MULTIPLY[network].wif);
    expect(decrypted.address).toBe(ADDRESSES[network]);
  });

  it.each(['mainnet', 'testnet'] as const)('creates, confirms and decrypts with EC multiply on %s', (network) => {
    const bip38 = new BIP38(Bismuth, network);
    expect(BIP38.intermediateCodeSync('MOLON LABE', { lot: 100000, sequence: 1, ownerSalt: '75ed1cdeb254cb38' }))
      .toBe(EC_MULTIPLY.intermediatePassphrase);

    const created = bip38.createNewEncryptedWIF(EC_MULTIPLY.intermediatePassphrase, 'wif-compressed', { seed: EC_MULTIPLY.seed });
    expect(created.encryptedWIF).toBe(EC_MULTIPLY[network].encryptedWIF);
    expect(created.confirmationCode).toBe(EC_MULTIPLY[network].confirmationCode);
    expect(created.address).toBe(EC_MULTIPLY[network].address);
    expect(checkDecode(created.encryptedWIF).slice(3, 7)).toEqual(addressHash(EC_MULTIPLY[network].address));

    expect(bip38.confirmCodeSync('MOLON LABE', created.confirmationCode, { detail: true }).address).toBe(EC_MULTIPLY[network].address);

    const decrypted = bip38.decryptSync(created.encryptedWIF, 'MOLON LABE', { detail: true });
    expect(decrypted.privateKey).toBe(EC_MULTIPLY.privateKey);
    expect(decrypted.wif).toBe(EC_MULTIPLY[network].wif);
    expect(decrypted.address).toBe(EC_MULTIPLY[network].address);
  });
});
