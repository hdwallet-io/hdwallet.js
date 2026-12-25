"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.Divi = exports.Testnet = exports.Mainnet = void 0;
const slip44_js_1 = require("../slip44.js");
const index_js_1 = require("../eccs/index.js");
const consts_js_1 = require("../consts.js");
const cryptocurrency_js_1 = require("./cryptocurrency.js");
class Mainnet extends cryptocurrency_js_1.Network {
    static NAME = 'mainnet';
    static PUBLIC_KEY_ADDRESS_PREFIX = 0x1e;
    static SCRIPT_ADDRESS_PREFIX = 0x0d;
    static XPRIVATE_KEY_VERSIONS = new consts_js_1.XPrivateKeyVersions({
        P2PKH: 0x0221312b,
        P2SH: 0x0221312b
    });
    static XPUBLIC_KEY_VERSIONS = new consts_js_1.XPublicKeyVersions({
        P2PKH: 0x022d2533,
        P2SH: 0x022d2533
    });
    static MESSAGE_PREFIX = '\x19Divi Signed Message:\n';
    static WIF_PREFIX = 0xd4;
}
exports.Mainnet = Mainnet;
class Testnet extends cryptocurrency_js_1.Network {
    static NAME = 'testnet';
    static PUBLIC_KEY_ADDRESS_PREFIX = 0x1e;
    static SCRIPT_ADDRESS_PREFIX = 0x0d;
    static XPRIVATE_KEY_VERSIONS = new consts_js_1.XPrivateKeyVersions({
        P2PKH: 0x3a805837,
        P2SH: 0x3a805837
    });
    static XPUBLIC_KEY_VERSIONS = new consts_js_1.XPublicKeyVersions({
        P2PKH: 0x3a8061a0,
        P2SH: 0x3a8061a0
    });
    static MESSAGE_PREFIX = '\x19Divi Signed Message:\n';
    static WIF_PREFIX = 0xd4;
}
exports.Testnet = Testnet;
class Divi extends cryptocurrency_js_1.Cryptocurrency {
    static NAME = 'Divi';
    static SYMBOL = 'DIVI';
    static INFO = new consts_js_1.Info({
        SOURCE_CODE: 'https://github.com/Divicoin/Divi',
        WHITEPAPER: 'https://wiki.diviproject.org/#whitepaper',
        WEBSITES: [
            'https://www.diviproject.org',
            'https://diviwallet.com'
        ]
    });
    static ECC = index_js_1.SLIP10Secp256k1ECC;
    static COIN_TYPE = slip44_js_1.CoinTypes.Divi;
    static SUPPORT_BIP38 = true;
    static NETWORKS = new consts_js_1.Networks({
        MAINNET: Mainnet,
        TESTNET: Testnet
    });
    static DEFAULT_NETWORK = Divi.NETWORKS.MAINNET;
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
    static DEFAULT_HD = Divi.HDS.BIP44;
    static DEFAULT_PATH = `m/44'/${Divi.COIN_TYPE}'/0'/0/0`;
    static ADDRESSES = new consts_js_1.Addresses([
        'P2PKH',
        'P2SH'
    ]);
    static DEFAULT_ADDRESS = Divi.ADDRESSES.P2PKH;
    static SEMANTICS = ['p2pkh', 'p2sh'];
    static DEFAULT_SEMANTIC = 'p2pkh';
}
exports.Divi = Divi;
//# sourceMappingURL=divi.js.map