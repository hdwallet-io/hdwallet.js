// SPDX-License-Identifier: MIT

import { SLIP39Mnemonic, BIP39Mnemonic } from '../../src/mnemonics';

const entropy: string = 'ffffffffffffffffffffffffffffffff';

// Split the entropy (master secret) into two groups: 2 of 3 shares, and 3 of 5 shares,
// where both groups are needed (group threshold 2), protected with a passphrase
const shares: string[] = SLIP39Mnemonic.fromEntropy(entropy, 'english', {
  groupThreshold: 2, groups: '2/3,3/5', passphrase: 'meherett'
}).split('\n');
const firstGroup: string[] = shares.slice(0, 3);
const secondGroup: string[] = shares.slice(3);

for (const share of shares) {
  console.log('Share:', share);
}

// Any 2 shares of the first group and any 3 shares of the second group recover it
console.log(
  SLIP39Mnemonic.decode([...firstGroup.slice(1), ...secondGroup.slice(0, 3)], { passphrase: 'meherett' }) === entropy,
  SLIP39Mnemonic.decode(shares, { passphrase: 'meherett' }) === entropy,  // Extra shares are ignored
  SLIP39Mnemonic.decode([...firstGroup.slice(0, 2), ...secondGroup.slice(2)], { passphrase: 'wrong' }) !== entropy,
  !SLIP39Mnemonic.isValid(firstGroup),  // One group is not enough
  new SLIP39Mnemonic([...firstGroup.slice(0, 2), ...secondGroup.slice(0, 3)]).getWords() === 20
);

// Back up an existing BIP39 mnemonic as SLIP39 shares (2 of 3), then recover the same words
const mnemonic: string = 'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about';
const backup: string[] = SLIP39Mnemonic.fromBIP39(mnemonic, { groups: '2/3' }).split('\n');

console.log(
  SLIP39Mnemonic.toBIP39(backup.slice(0, 2)) === mnemonic,
  SLIP39Mnemonic.toBIP39([backup[0], backup[2]]) === mnemonic,
  BIP39Mnemonic.isValid(SLIP39Mnemonic.toBIP39(backup.slice(1)))
);
