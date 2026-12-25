"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.Ripple = exports.Mainnet = void 0;
const slip44_js_1 = require("../slip44.js");
const index_js_1 = require("../eccs/index.js");
const consts_js_1 = require("../consts.js");
const cryptocurrency_js_1 = require("./cryptocurrency.js");
class Mainnet extends cryptocurrency_js_1.Network {
    static NAME = 'mainnet';
    static PUBLIC_KEY_ADDRESS_PREFIX = 0x00;
    static SCRIPT_ADDRESS_PREFIX = 0x00;
    static XPRIVATE_KEY_VERSIONS = new consts_js_1.XPrivateKeyVersions({
        P2PKH: 0x0488ade4,
        P2SH: 0x0488ade4
    });
    static XPUBLIC_KEY_VERSIONS = new consts_js_1.XPublicKeyVersions({
        P2PKH: 0x0488b21e,
        P2SH: 0x0488b21e
    });
    static MESSAGE_PREFIX = null;
    static WIF_PREFIX = 0x80;
}
exports.Mainnet = Mainnet;
class Ripple extends cryptocurrency_js_1.Cryptocurrency {
    static NAME = 'Ripple';
    static SYMBOL = 'XRP';
    static INFO = new consts_js_1.Info({
        SOURCE_CODE: 'https://github.com/ripple/rippled',
        WHITEPAPER: 'https://ripple.com/files/ripple_consensus_whitepaper.pdf',
        WEBSITES: [
            'https://xrpl.org'
        ]
    });
    static ECC = index_js_1.SLIP10Secp256k1ECC;
    static COIN_TYPE = slip44_js_1.CoinTypes.Ripple;
    static SUPPORT_BIP38 = true;
    static NETWORKS = new consts_js_1.Networks({
        MAINNET: Mainnet
    });
    static DEFAULT_NETWORK = Ripple.NETWORKS.MAINNET;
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
    static DEFAULT_HD = Ripple.HDS.BIP44;
    static DEFAULT_PATH = `m/44'/${Ripple.COIN_TYPE}'/0'/0/0`;
    static ADDRESSES = new consts_js_1.Addresses({
        RIPPLE: 'Ripple'
    });
    static DEFAULT_ADDRESS = Ripple.ADDRESSES.RIPPLE;
    static SEMANTICS = ['p2pkh', 'p2sh'];
    static DEFAULT_SEMANTIC = 'p2pkh';
    static PARAMS = new consts_js_1.Params({
        ALPHABET: 'rpshnaf39wBUDNEGHJKLM4PQRST7VWXYZ2bcdeCg65jkm8oFqi1tuvAxyz'
    });
}
exports.Ripple = Ripple;
//# sourceMappingURL=ripple.js.map