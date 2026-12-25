// SPDX-License-Identifier: MIT

import { SLIP39Mnemonic } from '../../src/mnemonics';
import { SEEDS, SLIP39Seed } from '../../src/seeds';

const entropy: string = 'ffffffffffffffffffffffffffffffff';
const shares: string[] = SLIP39Mnemonic.fromEntropy(entropy, 'english', {
  groups: '2/3', passphrase: 'meherett'
}).split('\n');

// The SLIP39 seed is the recovered master secret, used directly as the BIP32 seed (like Trezor)
const seed: string = SLIP39Seed.fromMnemonic(shares.slice(0, 2), { passphrase: 'meherett' });

console.log(
  seed === entropy,
  SEEDS.getSeedClass('SLIP39').fromMnemonic(new SLIP39Mnemonic(shares.slice(1)), { passphrase: 'meherett' }) === entropy,
  new SLIP39Seed(seed).getName() === 'SLIP39',
  SLIP39Seed.fromMnemonic(shares.slice(0, 2)) !== entropy  // Without the passphrase
);
