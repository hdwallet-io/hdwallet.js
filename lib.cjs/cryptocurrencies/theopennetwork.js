"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.TheOpenNetwork = exports.Testnet = exports.Mainnet = void 0;
const slip44_js_1 = require("../slip44.js");
const index_js_1 = require("../eccs/index.js");
const consts_js_1 = require("../consts.js");
const cryptocurrency_js_1 = require("./cryptocurrency.js");
class Mainnet extends cryptocurrency_js_1.Network {
    static NAME = 'mainnet';
    static XPRIVATE_KEY_VERSIONS = new consts_js_1.XPrivateKeyVersions({
        P2PKH: 0x0488ade4
    });
    static XPUBLIC_KEY_VERSIONS = new consts_js_1.XPublicKeyVersions({
        P2PKH: 0x0488b21e
    });
}
exports.Mainnet = Mainnet;
class Testnet extends cryptocurrency_js_1.Network {
    static NAME = 'testnet';
    static XPRIVATE_KEY_VERSIONS = new consts_js_1.XPrivateKeyVersions({
        P2PKH: 0x04358394
    });
    static XPUBLIC_KEY_VERSIONS = new consts_js_1.XPublicKeyVersions({
        P2PKH: 0x043587cf
    });
}
exports.Testnet = Testnet;
class TheOpenNetwork extends cryptocurrency_js_1.Cryptocurrency {
    static NAME = 'The-Open-Network';
    static SYMBOL = 'TON';
    static INFO = new consts_js_1.Info({
        SOURCE_CODE: 'https://github.com/ton-blockchain/ton',
        WHITEPAPER: 'https://docs.ton.org/ton.pdf',
        WEBSITES: [
            'https://ton.org'
        ]
    });
    static ECC = index_js_1.SLIP10Ed25519ECC;
    static COIN_TYPE = slip44_js_1.CoinTypes.TheOpenNetwork;
    static SUPPORT_BIP38 = false;
    static NETWORKS = new consts_js_1.Networks({
        MAINNET: Mainnet,
        TESTNET: Testnet
    });
    static DEFAULT_NETWORK = TheOpenNetwork.NETWORKS.MAINNET;
    static ENTROPIES = new consts_js_1.Entropies([
        'BIP39',
        'SLIP39'
    ]);
    static MNEMONICS = new consts_js_1.Mnemonics([
        'BIP39',
        'SLIP39'
    ]);
    static SEEDS = new consts_js_1.Seeds([
        'BIP39',
        'SLIP39'
    ]);
    static HDS = new consts_js_1.HDs([
        'BIP32',
        'BIP44'
    ]);
    static DEFAULT_HD = TheOpenNetwork.HDS.BIP32;
    // Path of TON wallets that use BIP39 mnemonics, such as Trust Wallet. It isn't applied
    // automatically; derive it with new CustomDerivation({ path: TheOpenNetwork.DEFAULT_PATH }) on the BIP32 HD.
    static DEFAULT_PATH = `m/44'/${TheOpenNetwork.COIN_TYPE}'/0'`;
    static ADDRESSES = new consts_js_1.Addresses({
        THE_OPEN_NETWORK: 'The-Open-Network'
    });
    static DEFAULT_ADDRESS = TheOpenNetwork.ADDRESSES.THE_OPEN_NETWORK;
    static SEMANTICS = ['p2pkh'];
    static DEFAULT_SEMANTIC = 'p2pkh';
    static PARAMS = new consts_js_1.Params({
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
exports.TheOpenNetwork = TheOpenNetwork;
//# sourceMappingURL=theopennetwork.js.map