"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.BitcoinCash = exports.Regtest = exports.Testnet = exports.Mainnet = void 0;
const slip44_js_1 = require("../slip44.js");
const index_js_1 = require("../eccs/index.js");
const consts_js_1 = require("../consts.js");
const cryptocurrency_js_1 = require("./cryptocurrency.js");
class Mainnet extends cryptocurrency_js_1.Network {
    static NAME = 'mainnet';
    static LEGACY_PUBLIC_KEY_ADDRESS_PREFIX = 0x00;
    static LEGACY_SCRIPT_ADDRESS_PREFIX = 0x05;
    static STD_PUBLIC_KEY_ADDRESS_PREFIX = 0x00;
    static STD_SCRIPT_ADDRESS_PREFIX = 0x08;
    static TOKEN_PUBLIC_KEY_ADDRESS_PREFIX = 0x10;
    static TOKEN_SCRIPT_ADDRESS_PREFIX = 0x18;
    static HRP = 'bitcoincash';
    static XPRIVATE_KEY_VERSIONS = new consts_js_1.XPrivateKeyVersions({
        P2PKH: 0x0488ade4,
        P2SH: 0x0488ade4
    });
    static XPUBLIC_KEY_VERSIONS = new consts_js_1.XPublicKeyVersions({
        P2PKH: 0x0488b21e,
        P2SH: 0x0488b21e
    });
    static WIF_PREFIX = 0x80;
}
exports.Mainnet = Mainnet;
class Testnet extends cryptocurrency_js_1.Network {
    static NAME = 'testnet';
    static LEGACY_PUBLIC_KEY_ADDRESS_PREFIX = 0x6f;
    static LEGACY_SCRIPT_ADDRESS_PREFIX = 0xc4;
    static STD_PUBLIC_KEY_ADDRESS_PREFIX = 0x00;
    static STD_SCRIPT_ADDRESS_PREFIX = 0x08;
    static TOKEN_PUBLIC_KEY_ADDRESS_PREFIX = 0x10;
    static TOKEN_SCRIPT_ADDRESS_PREFIX = 0x18;
    static HRP = 'bchtest';
    static XPRIVATE_KEY_VERSIONS = new consts_js_1.XPrivateKeyVersions({
        P2PKH: 0x04358394,
        P2SH: 0x04358394
    });
    static XPUBLIC_KEY_VERSIONS = new consts_js_1.XPublicKeyVersions({
        P2PKH: 0x043587cf,
        P2SH: 0x043587cf
    });
    static WIF_PREFIX = 0xef;
}
exports.Testnet = Testnet;
class Regtest extends Testnet {
    static NAME = 'regtest';
    static HRP = 'bchreg';
}
exports.Regtest = Regtest;
class BitcoinCash extends cryptocurrency_js_1.Cryptocurrency {
    static NAME = 'Bitcoin-Cash';
    static SYMBOL = 'BCH';
    static INFO = new consts_js_1.Info({
        SOURCE_CODE: 'https://github.com/bitcoincashorg/bitcoincash.org',
        WEBSITES: [
            'http://bch.info'
        ]
    });
    static ECC = index_js_1.SLIP10Secp256k1ECC;
    static COIN_TYPE = slip44_js_1.CoinTypes.BitcoinCash;
    static SUPPORT_BIP38 = false;
    static NETWORKS = new consts_js_1.Networks({
        MAINNET: Mainnet,
        TESTNET: Testnet,
        REGTEST: Regtest
    });
    static DEFAULT_NETWORK = BitcoinCash.NETWORKS.MAINNET;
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
    static DEFAULT_HD = BitcoinCash.HDS.BIP44;
    static DEFAULT_PATH = `m/44'/${BitcoinCash.COIN_TYPE}'/0'/0/0`;
    static ADDRESSES = new consts_js_1.Addresses([
        { BITCOINCASH: 'BitcoinCash' },
        'P2PKH',
        'P2SH'
    ]);
    static DEFAULT_ADDRESS = BitcoinCash.ADDRESSES.BITCOINCASH;
    static SEMANTICS = ['p2pkh', 'p2sh'];
    static DEFAULT_SEMANTIC = 'p2pkh';
    static ADDRESS_TYPES = new consts_js_1.AddressTypes({
        STD: 'std',
        LEGACY: 'legacy',
        TOKEN: 'token'
    });
    static DEFAULT_ADDRESS_TYPE = BitcoinCash.ADDRESS_TYPES.STD;
}
exports.BitcoinCash = BitcoinCash;
//# sourceMappingURL=bitcoincash.js.map