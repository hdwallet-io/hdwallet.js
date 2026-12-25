// SPDX-License-Identifier: MIT

import { SEEDS, SLIP39Seed } from '../../src/seeds';
import { SLIP39Mnemonic, BIP39Mnemonic } from '../../src/mnemonics';
import { MnemonicError } from '../../src/exceptions';

const BIP39_WORDS = 'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about';

describe('SLIP39Seed', () => {

  it('is registered with the SLIP39 lengths', () => {
    expect(SLIP39Seed.getName()).toBe('SLIP39');
    expect(SEEDS.getSeedClass('SLIP39')).toBe(SLIP39Seed);
    expect(SLIP39Seed.isValid('00'.repeat(16))).toBe(true);
    expect(SLIP39Seed.isValid('00'.repeat(64))).toBe(true);
    expect(SLIP39Seed.isValid('00'.repeat(17))).toBe(false);
  });

  it('recovers the master secret as the seed', () => {
    const shares = SLIP39Mnemonic.encode('00'.repeat(16), 'english', { groups: '2/3', passphrase: 'TREZOR' }).split('\n');
    expect(SLIP39Seed.fromMnemonic(shares.slice(0, 2), { passphrase: 'TREZOR' })).toBe('00'.repeat(16));
    expect(SLIP39Seed.fromMnemonic(shares.join('\n'), { passphrase: 'TREZOR' })).toBe('00'.repeat(16));
    expect(SLIP39Seed.fromMnemonic(new SLIP39Mnemonic(shares.slice(1)), { passphrase: 'TREZOR' })).toBe('00'.repeat(16));
    expect(SLIP39Seed.fromMnemonic(shares.slice(0, 2))).not.toBe('00'.repeat(16));
    expect(new SLIP39Seed('00'.repeat(16)).getSeed()).toBe('00'.repeat(16));
  });

  it('rejects other mnemonics', () => {
    expect(() => SLIP39Seed.fromMnemonic(new BIP39Mnemonic(BIP39_WORDS))).toThrow(MnemonicError);
  });
});
