"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.Dogecoin = exports.Testnet = exports.Mainnet = void 0;
const slip44_js_1 = require("../slip44.js");
const index_js_1 = require("../eccs/index.js");
const consts_js_1 = require("../consts.js");
const cryptocurrency_js_1 = require("./cryptocurrency.js");
class Mainnet extends cryptocurrency_js_1.Network {
    static NAME = 'mainnet';
    static PUBLIC_KEY_ADDRESS_PREFIX = 0x1e;
    static SCRIPT_ADDRESS_PREFIX = 0x16;
    static HRP = 'dogecoin';
    static WITNESS_VERSIONS = new consts_js_1.WitnessVersions({
        P2WPKH: 0x00,
        P2WSH: 0x00
    });
    static XPRIVATE_KEY_VERSIONS = new consts_js_1.XPrivateKeyVersions({
        DOGECOIN: 0x02fac398,
        P2PKH: 0x0488ade4,
        P2SH: 0x0488ade4,
        P2WPKH: 0x04b2430c,
        P2WPKH_IN_P2SH: 0x049d7878
    });
    static XPUBLIC_KEY_VERSIONS = new consts_js_1.XPublicKeyVersions({
        DOGECOIN: 0x02facafd,
        P2PKH: 0x0488b21e,
        P2SH: 0x0488b21e,
        P2WPKH: 0x04b24746,
        P2WPKH_IN_P2SH: 0x049d7cb2
    });
    static MESSAGE_PREFIX = '\x19Dogecoin Signed Message:\n';
    static WIF_PREFIX = 0x9e;
}
exports.Mainnet = Mainnet;
class Testnet extends cryptocurrency_js_1.Network {
    static NAME = 'testnet';
    static PUBLIC_KEY_ADDRESS_PREFIX = 0x71;
    static SCRIPT_ADDRESS_PREFIX = 0xc4;
    static HRP = 'dogecointestnet';
    static WITNESS_VERSIONS = new consts_js_1.WitnessVersions({
        P2WPKH: 0x00,
        P2WSH: 0x00
    });
    static XPRIVATE_KEY_VERSIONS = new consts_js_1.XPrivateKeyVersions({
        DOGECOIN: 0x04358394,
        P2PKH: 0x04358394,
        P2SH: 0x04358394,
        P2WPKH: 0x04358394,
        P2WPKH_IN_P2SH: 0x04358394
    });
    static XPUBLIC_KEY_VERSIONS = new consts_js_1.XPublicKeyVersions({
        DOGECOIN: 0x043587cf,
        P2PKH: 0x043587cf,
        P2SH: 0x043587cf,
        P2WPKH: 0x043587cf,
        P2WPKH_IN_P2SH: 0x043587cf
    });
    static MESSAGE_PREFIX = '\x19Dogecoin Signed Message:\n';
    static WIF_PREFIX = 0xf1;
}
exports.Testnet = Testnet;
class Dogecoin extends cryptocurrency_js_1.Cryptocurrency {
    static NAME = 'Dogecoin';
    static SYMBOL = 'DOGE';
    static INFO = new consts_js_1.Info({
        SOURCE_CODE: 'https://github.com/dogecoin/dogecoin',
        WHITEPAPER: 'https://github.com/dogecoin/dogecoin/blob/master/README.md',
        WEBSITES: [
            'http://dogecoin.com'
        ]
    });
    static ECC = index_js_1.SLIP10Secp256k1ECC;
    static COIN_TYPE = slip44_js_1.CoinTypes.Dogecoin;
    static SUPPORT_BIP38 = true;
    static NETWORKS = new consts_js_1.Networks({
        MAINNET: Mainnet,
        TESTNET: Testnet
    });
    static DEFAULT_NETWORK = Dogecoin.NETWORKS.MAINNET;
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
    static DEFAULT_HD = Dogecoin.HDS.BIP44;
    static DEFAULT_PATH = `m/44'/${Dogecoin.COIN_TYPE}'/0'/0/0`;
    static ADDRESSES = new consts_js_1.Addresses([
        'P2PKH',
        'P2SH',
        'P2WPKH',
        { P2WPKH_IN_P2SH: 'P2WPKH-In-P2SH' }
    ]);
    static DEFAULT_ADDRESS = Dogecoin.ADDRESSES.P2PKH;
    static SEMANTICS = ['dogecoin', 'p2pkh', 'p2sh', 'p2wpkh', 'p2wpkh-in-p2sh'];
    static DEFAULT_SEMANTIC = 'dogecoin';
}
exports.Dogecoin = Dogecoin;
//# sourceMappingURL=dogecoin.js.map