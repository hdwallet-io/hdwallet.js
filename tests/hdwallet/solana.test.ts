// SPDX-License-Identifier: MIT

import { HDWallet } from '../../src/hdwallet';
import { Solana } from '../../src/cryptocurrencies';
import { BIP32HD } from '../../src/hds';
import { CustomDerivation } from '../../src/derivations';
import { BIP39Mnemonic } from '../../src/mnemonics';

const MNEMONIC = 'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about';

describe('Solana', () => {
  it('defaults to BIP32 with the hardened path of Solana wallets, m/44\'/501\'/0\'/0\'', () => {
    expect(Solana.DEFAULT_HD).toBe('BIP32');
    expect(Solana.DEFAULT_PATH).toBe("m/44'/501'/0'/0'");

    const hdwallet = new HDWallet(Solana, { hd: BIP32HD })
      .fromMnemonic(new BIP39Mnemonic(MNEMONIC))
      .fromDerivation(new CustomDerivation({ path: Solana.DEFAULT_PATH }));

    expect(hdwallet.getPath()).toBe("m/44'/501'/0'/0'");
    expect(hdwallet.getAddress()).toBe('HAgk14JpMQLgt6rVgv7cBQFJWFto5Dqxi472uT3DKpqk');
  });
});
