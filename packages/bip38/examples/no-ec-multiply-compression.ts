// SPDX-License-Identifier: MIT

import { BIP38 } from '../src';
import { Bitcoin as Cryptocurrency } from '@hdwallet/core/cryptocurrencies';

// The passphrase used to encrypt and decrypt
const PASSPHRASE: string = 'meherett';
// The Wallet Import Format (WIF) key to protect
const WIF: string = 'L44B5gGEpqEDRS9vVPz7QT35jcBG2r3CZwSwQ4fCewXAhAhqGVpP';  // wif-compressed type
// The network
const NETWORK: string = 'mainnet';

async function main(): Promise<void> {

  const bip38: BIP38 = new BIP38(Cryptocurrency, NETWORK);

  // Encrypt the WIF with the passphrase (BIP38 without EC multiply)
  const encryptedWIF: string = await bip38.encrypt(WIF, PASSPHRASE);
  console.log('BIP38 Encrypted WIF:', encryptedWIF);

  // Decrypt it back to the original WIF, with the details
  console.log('BIP38 Decrypted:', await bip38.decrypt(encryptedWIF, PASSPHRASE, { detail: true }));
}

main();
