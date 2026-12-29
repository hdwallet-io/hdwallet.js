// SPDX-License-Identifier: MIT

import { HDWallet } from '../../../src/hdwallet';
import { Algorand } from '../../../src/cryptocurrencies';
import { CustomDerivation } from '../../../src/derivations';
import { KholawEd25519PrivateKey } from '../../../src/eccs';
import { AlgorandHD } from '../../../src/hds';
import { BIP39Mnemonic } from '../../../src/mnemonics';
import { bytesToString, getBytes } from '../../../src/utils';

const MNEMONIC = 'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about';

function wallet(path: string): HDWallet {
  return new HDWallet(Algorand, { hd: AlgorandHD })
    .fromMnemonic(new BIP39Mnemonic(MNEMONIC))
    .fromDerivation(new CustomDerivation({ path }));
}

describe('Algorand private key', () => {
  // The private key must belong to the public key and address, also on non-hardened levels
  it.each([
    "m/44'/283'/0'", "m/44'/283'/0'/0'", "m/44'/283'/0'/0", "m/44'/283'/0'/0/0", "m/44'/283'/0'/1/7", "m/0'/0"
  ])('matches the public key and address at %s', (path) => {
    const hdwallet = wallet(path);
    const publicKey = bytesToString(
      KholawEd25519PrivateKey.fromBytes(getBytes(hdwallet.getPrivateKey() as string)).getPublicKey().getRawCompressed()
    );
    expect(publicKey).toBe(hdwallet.getPublicKey());

    const restored = new HDWallet(Algorand, { hd: AlgorandHD })
      .fromXPrivateKey(hdwallet.getXPrivateKey() as string, true, false);
    expect(restored.getAddress()).toBe(hdwallet.getAddress());
  });

  it('gives the same address on the default path as the watch-only parent', () => {
    const hdwallet = wallet(Algorand.DEFAULT_PATH);
    expect(hdwallet.getAddress()).toBe('ACJDJWM7GWMKJFROZP2VSWZBP5FLSSMMMFXL5MPLZQRPQFARUKKRLAZ53E');

    const watchOnly = new HDWallet(Algorand, { hd: AlgorandHD })
      .fromXPublicKey(wallet("m/44'/283'/0'").getXPublicKey() as string, true, false)
      .fromDerivation(new CustomDerivation({ path: 'm/0/0' }));
    expect(watchOnly.getAddress()).toBe(hdwallet.getAddress());
  });
});
