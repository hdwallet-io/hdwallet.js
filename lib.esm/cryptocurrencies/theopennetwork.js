// SPDX-License-Identifier: MIT
import { CoinTypes } from '../slip44.js';
import { SLIP10Ed25519ECC } from '../eccs/index.js';
import { Info, Entropies, Mnemonics, Seeds, HDs, Addresses, Networks, Params, XPrivateKeyVersions, XPublicKeyVersions } from '../consts.js';
import { Cryptocurrency, Network } from './cryptocurrency.js';
export class Mainnet extends Network {
    static NAME = 'mainnet';
    static XPRIVATE_KEY_VERSIONS = new XPrivateKeyVersions({
        P2PKH: 0x0488ade4
    });
    static XPUBLIC_KEY_VERSIONS = new XPublicKeyVersions({
        P2PKH: 0x0488b21e
    });
}
export class Testnet extends Network {
    static NAME = 'testnet';
    static XPRIVATE_KEY_VERSIONS = new XPrivateKeyVersions({
        P2PKH: 0x04358394
    });
    static XPUBLIC_KEY_VERSIONS = new XPublicKeyVersions({
        P2PKH: 0x043587cf
    });
}
export class TheOpenNetwork extends Cryptocurrency {
    static NAME = 'The-Open-Network';
    static SYMBOL = 'TON';
    static INFO = new Info({
        SOURCE_CODE: 'https://github.com/ton-blockchain/ton',
        WHITEPAPER: 'https://docs.ton.org/ton.pdf',
        WEBSITES: [
            'https://ton.org'
        ]
    });
    static ECC = SLIP10Ed25519ECC;
    static COIN_TYPE = CoinTypes.TheOpenNetwork;
    static SUPPORT_BIP38 = false;
    static NETWORKS = new Networks({
        MAINNET: Mainnet,
        TESTNET: Testnet
    });
    static DEFAULT_NETWORK = TheOpenNetwork.NETWORKS.MAINNET;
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
    static HDS = new HDs([
        'BIP32',
        'BIP44'
    ]);
    static DEFAULT_HD = TheOpenNetwork.HDS.BIP32;
    // Path of TON wallets that use BIP39 mnemonics, such as Trust Wallet. It isn't applied
    // automatically; derive it with new CustomDerivation({ path: TheOpenNetwork.DEFAULT_PATH }) on the BIP32 HD.
    static DEFAULT_PATH = `m/44'/${TheOpenNetwork.COIN_TYPE}'/0'`;
    static ADDRESSES = new Addresses({
        THE_OPEN_NETWORK: 'The-Open-Network'
    });
    static DEFAULT_ADDRESS = TheOpenNetwork.ADDRESSES.THE_OPEN_NETWORK;
    static SEMANTICS = ['p2pkh'];
    static DEFAULT_SEMANTIC = 'p2pkh';
    static PARAMS = new Params({
        BOUNCEABLE_TAG: 0x11,
        NON_BOUNCEABLE_TAG: 0x51,
        TESTNET_FLAG: 0x80,
        WORKCHAIN: 0,
        WALLET_ID: 698983191,
        MAINNET_GLOBAL_ID: -239,
        TESTNET_GLOBAL_ID: -3,
        DEFAULT_WALLET_VERSION: 'v4r2',
        DEFAULT_BOUNCEABLE: false
    });
}
//# sourceMappingURL=theopennetwork.js.map