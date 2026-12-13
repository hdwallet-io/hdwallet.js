// SPDX-License-Identifier: MIT

import { randomBytes } from 'node:crypto';

import { BIP38, WIFType } from '../src';
import { Bitcoin as Cryptocurrency } from '@hdwallet/core/cryptocurrencies';

// The passphrase of the owner
const PASSPHRASE: string = 'meherett';
// A random owner salt, or your own (4 bytes)
const OWNER_SALT: Uint8Array = randomBytes(4);  // Example: '75ed1cde'
// A random seed, or your own (24 bytes)
const SEED: Uint8Array = randomBytes(24);  // Example: '99241d58245c883896f80843d2846672d7312e6195ca1a6c'
// The WIF type of the new key
const WIF_TYPE: WIFType = 'wif-compressed';
// The network
const NETWORK: string = 'mainnet';
// The lot (100000 to 999999) and sequence (0 to 4095)
const LOT: number = 567885;
const SEQUENCE: number = 1;

async function main(): Promise<void> {

  const bip38: BIP38 = new BIP38(Cryptocurrency, NETWORK);

  // The owner makes an intermediate code from the passphrase and hands it out
  const intermediatePassphrase: string = await BIP38.intermediateCode(PASSPHRASE, {
    ownerSalt: OWNER_SALT, lot: LOT, sequence: SEQUENCE
  });
  console.log('Intermediate Passphrase:', intermediatePassphrase);

  // Anyone with the code creates a new encrypted key, without knowing the passphrase
  const encrypted = bip38.createNewEncryptedWIF(intermediatePassphrase, WIF_TYPE, { seed: SEED });
  console.log('Encrypted WIF:', encrypted);

  // The owner checks the confirmation code with the passphrase
  console.log('Confirm Code:', await bip38.confirmCode(PASSPHRASE, encrypted.confirmationCode, { detail: true }));

  // The owner decrypts the key with the passphrase
  console.log('BIP38 Decrypted:', await bip38.decrypt(encrypted.encryptedWIF, PASSPHRASE, { detail: true }));
}

main();
