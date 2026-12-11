// SPDX-License-Identifier: MIT

import { HDWallet } from '../../src/hdwallet';
import { TheOpenNetworkAddress } from '../../src/addresses';
import { TheOpenNetwork } from '../../src/cryptocurrencies';
import { CustomDerivation } from '../../src/derivations';
import { BIP39Mnemonic } from '../../src/mnemonics';
import { getBytes, bytesToString } from '../../src/utils';

// BIP39 mnemonic and v4r2 address of the Trust Wallet Core TON test vector:
// https://github.com/trustwallet/wallet-core/blob/master/tests/chains/TheOpenNetwork/TWAnyAddressTests.cpp
const MNEMONIC = 'stuff diamond cycle federal scan spread pigeon people engage teach snack grain';
const TRUST_WALLET_ADDRESS = 'UQDYW_1eScJVxtitoBRksvoV9cCYo4uKGWLVNIHB1JqRRyQx';

// Addresses of the official TON SDK (@ton/ton WalletContractV4 and WalletContractV5R1)
const PUBLIC_KEY = '00d14696583ee9144878635b557d515a502b04366818dfe7765737746b4f57978d';
const SDK_ADDRESSES: [string, string, boolean, string][] = [
  ['v4r2', 'mainnet', false, 'UQAdGH9zh3uTnsckECChKLGOEmHbOqBJM6P3d2GPHhAtuzS2'],
  ['v4r2', 'mainnet', true, 'EQAdGH9zh3uTnsckECChKLGOEmHbOqBJM6P3d2GPHhAtu2lz'],
  ['v4r2', 'testnet', false, '0QAdGH9zh3uTnsckECChKLGOEmHbOqBJM6P3d2GPHhAtu488'],
  ['v5r1', 'mainnet', false, 'UQCZg4OctGv75Ptul9SXbSOpNTefD-Gr_K08996YRvu02udK'],
  ['v5r1', 'testnet', false, '0QDZ-LRq0Tu3sJxVxCOVQO6f2rk-XLk9uwnrb2nkbGsr2J3D']
];

// Outputs of python-hdwallet v3.7.0 for the same keys, see tests/data/json/the-open-network.json
const cases = require('../data/json/the-open-network.json') as {
  ['public-key']: string; ['wallet-version']: string; network: string; bounceable: boolean;
  workchain: number; address: string; ['account-id']: string;
}[];

describe('The-Open-Network', () => {

  it('generates the Trust Wallet address from a mnemonic', () => {
    const hdwallet = new HDWallet(TheOpenNetwork).fromMnemonic(
      new BIP39Mnemonic(MNEMONIC)
    ).fromDerivation(
      new CustomDerivation({ path: TheOpenNetwork.DEFAULT_PATH })
    );

    expect(hdwallet.getHD()).toBe('BIP32');
    expect(hdwallet.getPath()).toBe("m/44'/607'/0'");
    expect(hdwallet.getDepth()).toBe(3);
    expect(hdwallet.getAddress()).toBe(TRUST_WALLET_ADDRESS);
    expect(hdwallet.getAddress({ walletVersion: 'v4r2', bounceable: false })).toBe(TRUST_WALLET_ADDRESS);

    const addresses = hdwallet.getDump(['root'])['addresses'];
    expect(addresses['v4r2']).toBe(TRUST_WALLET_ADDRESS);
    expect(addresses['v5r1']).toBe(hdwallet.getAddress({ walletVersion: 'v5r1' }));
  });

  it.each(SDK_ADDRESSES)('matches the TON SDK %s %s address (bounceable: %s)', (walletVersion, networkType, bounceable, address) => {
    expect(TheOpenNetworkAddress.encode(PUBLIC_KEY, { walletVersion, networkType, bounceable })).toBe(address);
    expect(TheOpenNetworkAddress.decode(address, { networkType })).toBe(bytesToString(
      TheOpenNetworkAddress.getAccountID(getBytes(PUBLIC_KEY.slice(2)), walletVersion, 0, networkType)
    ));
  });

  it('matches python-hdwallet for every wallet version, network, bounceable flag and workchain', () => {
    expect(cases).toHaveLength(256);
    for (const c of cases) {
      const address = TheOpenNetworkAddress.encode(c['public-key'], {
        walletVersion: c['wallet-version'], networkType: c.network, bounceable: c.bounceable, workchain: c.workchain
      });
      expect(address).toBe(c.address);
      expect(TheOpenNetworkAddress.decode(address, { networkType: c.network })).toBe(c['account-id']);
    }
  });

  it.each([
    ['UQAdGH9zh3uTnsckECChKLGOEmHbOqBJM6P3d2GPHhAtuzS3', 'mainnet', 'checksum'],
    ['0QAdGH9zh3uTnsckECChKLGOEmHbOqBJM6P3d2GPHhAtu488', 'mainnet', 'network'],
    ['UQAdGH9zh3uTnsckECChKLGOEmHbOqBJM6P3d2GPHhAtuzS2', 'testnet', 'network'],
    ['UQAdGH9zh3uTnsckECChKLGOEmHbOqBJM6P3d2GPHhAtuz', 'mainnet', 'length']
  ])('rejects invalid address %s on %s', (address, networkType, error) => {
    expect(() => TheOpenNetworkAddress.decode(address, { networkType })).toThrow(error);
  });

  it('rejects an invalid wallet version or workchain', () => {
    expect(() => TheOpenNetworkAddress.encode(PUBLIC_KEY, { walletVersion: 'v3r2' })).toThrow('wallet version');
    expect(() => TheOpenNetworkAddress.encode(PUBLIC_KEY, { workchain: 1 })).toThrow('workchain');
  });
});
