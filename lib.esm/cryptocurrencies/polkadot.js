// SPDX-License-Identifier: MIT
import { CoinTypes } from '../slip44.js';
import { SLIP10Ed25519ECC } from '../eccs/index.js';
import { Info, Entropies, Mnemonics, Seeds, HDs, Addresses, Networks, Params, XPrivateKeyVersions, XPublicKeyVersions } from '../consts.js';
import { Cryptocurrency, Network } from './cryptocurrency.js';
export class Mainnet extends Network {
    static NAME = 'mainnet';
    static PUBLIC_KEY_ADDRESS_PREFIX = 0; // SS58 address format
    static XPRIVATE_KEY_VERSIONS = new XPrivateKeyVersions({
        P2PKH: 0x0488ade4
    });
    static XPUBLIC_KEY_VERSIONS = new XPublicKeyVersions({
        P2PKH: 0x0488b21e
    });
}
export class Polkadot extends Cryptocurrency {
    static NAME = 'Polkadot';
    static SYMBOL = 'DOT';
    static INFO = new Info({
        SOURCE_CODE: 'https://github.com/paritytech/polkadot-sdk',
        WHITEPAPER: 'https://polkadot.com/papers/Polkadot-whitepaper.pdf',
        WEBSITES: [
            'https://polkadot.com'
        ]
    });
    static ECC = SLIP10Ed25519ECC;
    static COIN_TYPE = CoinTypes.Polkadot;
    static SUPPORT_BIP38 = false;
    static NETWORKS = new Networks({
        MAINNET: Mainnet
    });
    static DEFAULT_NETWORK = Polkadot.NETWORKS.MAINNET;
    static ENTROPIES = new Entropies([
        'BIP39',
        'SLIP39'
    ]);
    static MNEMONICS = new Mnemonics([
        'BIP39',
        'SLIP39'
    ]);
    static SEEDS = new Seeds([
        'BIP39',
        'SLIP39'
    ]);
    // SLIP-0010 Ed25519 only defines hardened derivation, and the change and address levels of the
    // BIP44 HD are never hardened, so it would derive addresses that no other wallet can restore.
    static HDS = new HDs([
        'BIP32'
    ]);
    static DEFAULT_HD = Polkadot.HDS.BIP32;
    // Path of Ed25519 wallets that use BIP39 seeds, such as Trust Wallet. It isn't applied
    // automatically; derive it with new CustomDerivation({ path: Polkadot.DEFAULT_PATH }) on the BIP32 HD.
    static DEFAULT_PATH = `m/44'/${Polkadot.COIN_TYPE}'/0'/0'/0'`;
    static ADDRESSES = new Addresses({
        POLKADOT: 'Polkadot'
    });
    static DEFAULT_ADDRESS = Polkadot.ADDRESSES.POLKADOT;
    static SEMANTICS = ['p2pkh'];
    static DEFAULT_SEMANTIC = 'p2pkh';
    static PARAMS = new Params({
        CHECKSUM_PREFIX: 'SS58PRE',
        CHECKSUM_LENGTH: 2
    });
}
//# sourceMappingURL=polkadot.js.map