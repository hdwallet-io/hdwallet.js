// SPDX-License-Identifier: MIT

import { HDWallet } from '../../../../src';
import { PUBLIC_KEY_TYPES } from '../../../../src/consts';
import { Bitcoin } from '../../../../src/cryptocurrencies';
import { ElectrumDerivation } from '../../../../src/derivations';
import { ElectrumV2HD } from '../../../../src/hds';
import { ElectrumV2Mnemonic } from '../../../../src/mnemonics';
import { ElectrumV2Seed } from '../../../../src/seeds';
import { HDOptionsInterface } from '../../../../src/interfaces';

// Test vector from https://github.com/spesmilo/electrum/blob/master/tests/test_wallet_vertical.py
const MNEMONIC = 'bitter grass shiver impose acquire brush forget axis eager alone wine silver';
const ADDRESS = 'bc1q3g5tmkmlvxryhh843v4dz026avatc0zzr6h3af';

function electrumV2HD(options: HDOptionsInterface): ElectrumV2HD {
  return new ElectrumV2HD(options).fromSeed(
    ElectrumV2Seed.fromMnemonic(MNEMONIC, { mnemonicType: 'segwit' })
  ).fromDerivation(
    new ElectrumDerivation({ change: 0, address: 0 })
  );
}

describe('Electrum-V2 segwit default public key type', () => {

  it('matches Electrum', () => {
    const hd = electrumV2HD({ mode: 'segwit' });
    expect(hd.getPublicKeyType()).toBe(PUBLIC_KEY_TYPES.COMPRESSED);
    expect(hd.getAddress()).toBe(ADDRESS);

    const hdwallet = new HDWallet(Bitcoin, {
      hd: ElectrumV2HD, mode: 'segwit', mnemonicType: 'segwit'
    }).fromMnemonic(
      new ElectrumV2Mnemonic(MNEMONIC, { mnemonicType: 'segwit' })
    ).fromDerivation(
      new ElectrumDerivation({ change: 0, address: 0 })
    );
    expect(hdwallet.getPublicKeyType()).toBe(PUBLIC_KEY_TYPES.COMPRESSED);
    expect(hdwallet.getAddress()).toBe(ADDRESS);
  });

  it('keeps the other public key types unchanged', () => {
    expect(electrumV2HD({ mode: 'standard' }).getPublicKeyType()).toBe(PUBLIC_KEY_TYPES.UNCOMPRESSED);
    expect(
      electrumV2HD({ mode: 'segwit', publicKeyType: PUBLIC_KEY_TYPES.UNCOMPRESSED }).getAddress()
    ).toBe('bc1q88hm4ep4y2phhfntq9cayvvxprqzzp5auzupqc');
  });
});
