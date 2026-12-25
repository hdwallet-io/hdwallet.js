"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.InternetComputer = exports.Mainnet = void 0;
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
class InternetComputer extends cryptocurrency_js_1.Cryptocurrency {
    static NAME = 'Internet-Computer';
    static SYMBOL = 'ICP';
    static INFO = new consts_js_1.Info({
        SOURCE_CODE: 'https://github.com/dfinity/ic',
        WHITEPAPER: 'https://internetcomputer.org/whitepaper.pdf',
        WEBSITES: [
            'https://internetcomputer.org'
        ]
    });
    static ECC = index_js_1.SLIP10Secp256k1ECC;
    static COIN_TYPE = slip44_js_1.CoinTypes.InternetComputer;
    static SUPPORT_BIP38 = false;
    static NETWORKS = new consts_js_1.Networks({
        MAINNET: Mainnet
    });
    static DEFAULT_NETWORK = InternetComputer.NETWORKS.MAINNET;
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
    static DEFAULT_HD = InternetComputer.HDS.BIP44;
    static DEFAULT_PATH = `m/44'/${InternetComputer.COIN_TYPE}'/0'/0/0`;
    static ADDRESSES = new consts_js_1.Addresses({
        INTERNET_COMPUTER: 'Internet-Computer'
    });
    static DEFAULT_ADDRESS = InternetComputer.ADDRESSES.INTERNET_COMPUTER;
    // The account identifier is what Trust Wallet and exchanges show, the principal is
    // what the NNS dapp shows; both are made from the same public key
    static ADDRESS_TYPES = new consts_js_1.AddressTypes({
        ACCOUNT_ID: 'account-id',
        PRINCIPAL: 'principal'
    });
    static DEFAULT_ADDRESS_TYPE = InternetComputer.ADDRESS_TYPES.ACCOUNT_ID;
    static SEMANTICS = ['p2pkh'];
    static DEFAULT_SEMANTIC = 'p2pkh';
    static PARAMS = new consts_js_1.Params({
        // DER prefix of a secp256k1 SubjectPublicKeyInfo, followed by the 65-byte uncompressed public key
        DER_PUBLIC_KEY_PREFIX: '3056301006072a8648ce3d020106052b8104000a034200',
        SELF_AUTHENTICATING_TAG: 0x02,
        ACCOUNT_ID_DOMAIN_SEPARATOR: '\x0aaccount-id'
    });
}
exports.InternetComputer = InternetComputer;
//# sourceMappingURL=internetcomputer.js.map