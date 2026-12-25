"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.Filecoin = exports.Mainnet = void 0;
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
    static WIF_PREFIX = 0x80;
}
exports.Mainnet = Mainnet;
class Filecoin extends cryptocurrency_js_1.Cryptocurrency {
    static NAME = 'Filecoin';
    static SYMBOL = 'FIL';
    static INFO = new consts_js_1.Info({
        SOURCE_CODE: 'https://github.com/filecoin-project',
        WHITEPAPER: 'https://docs.filecoin.io',
        WEBSITES: [
            'https://filecoin.io'
        ]
    });
    static ECC = index_js_1.SLIP10Secp256k1ECC;
    static COIN_TYPE = slip44_js_1.CoinTypes.Filecoin;
    static SUPPORT_BIP38 = false;
    static NETWORKS = new consts_js_1.Networks({
        MAINNET: Mainnet
    });
    static DEFAULT_NETWORK = Filecoin.NETWORKS.MAINNET;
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
    static DEFAULT_HD = Filecoin.HDS.BIP44;
    static DEFAULT_PATH = `m/44'/${Filecoin.COIN_TYPE}'/0'/0/0`;
    static ADDRESSES = new consts_js_1.Addresses({
        FILECOIN: 'Filecoin'
    });
    static DEFAULT_ADDRESS = Filecoin.ADDRESSES.FILECOIN;
    static SEMANTICS = ['p2pkh'];
    static DEFAULT_SEMANTIC = 'p2pkh';
    static ADDRESS_TYPES = new consts_js_1.AddressTypes({
        SECP256K1: 'secp256k1',
        BLS: 'bls'
    });
    static DEFAULT_ADDRESS_TYPE = Filecoin.ADDRESS_TYPES.SECP256K1;
    static PARAMS = new consts_js_1.Params({
        ALPHABET: 'abcdefghijklmnopqrstuvwxyz234567',
        ADDRESS_PREFIX: 'f',
        ADDRESS_TYPES: {
            SECP256K1: 0x01,
            BLS: 0x03
        }
    });
}
exports.Filecoin = Filecoin;
//# sourceMappingURL=filecoin.js.map