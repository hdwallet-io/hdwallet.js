// SPDX-License-Identifier: MIT

import { HDWallet } from '../../src/hdwallet';
import { Nano } from '../../src/cryptocurrencies';
import { BIP32HD } from '../../src/hds';
import { CustomDerivation } from '../../src/derivations';
import { BIP39Mnemonic } from '../../src/mnemonics';

// Test vector of the Nano docs: https://docs.nano.org/integration-guides/key-management/
const MNEMONIC = 'edge defense waste choose enrich upon flee junk siren film clown finish ' +
  'luggage leader kid quick brick print evidence swap drill paddle truly occur';

describe('Nano', () => {
  it('defaults to the hardened path of Nano wallets, m/44\'/165\'/0\'', () => {
    // Nano wallets (Ledger, Nault, Natrium) derive accounts at m/44'/165'/<index>', hardened only
    expect(Nano.DEFAULT_HD).toBe('BIP32');
    expect(Nano.DEFAULT_PATH).toBe("m/44'/165'/0'");

    const hdwallet = new HDWallet(Nano, { hd: BIP32HD, passphrase: 'some password' })
      .fromMnemonic(new BIP39Mnemonic(MNEMONIC))
      .fromDerivation(new CustomDerivation({ path: Nano.DEFAULT_PATH }));

    expect(hdwallet.getPath()).toBe("m/44'/165'/0'");
    expect(hdwallet.getPrivateKey()).toBe('3be4fc2ef3f3b7374e6fc4fb6e7bb153f8a2998b3b3dab50853eabe128024143');
    expect(hdwallet.getAddress()).toBe('nano_1pu7p5n3ghq1i1p4rhmek41f5add1uh34xpb94nkbxe8g4a6x1p69emk8y1d');
  });
});
