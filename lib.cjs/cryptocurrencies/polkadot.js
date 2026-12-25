"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.Polkadot = exports.Mainnet = void 0;
const slip44_js_1 = require("../slip44.js");
const index_js_1 = require("../eccs/index.js");
const consts_js_1 = require("../consts.js");
const cryptocurrency_js_1 = require("./cryptocurrency.js");
class Mainnet extends cryptocurrency_js_1.Network {
    static NAME = 'mainnet';
    static PUBLIC_KEY_ADDRESS_PREFIX = 0; // SS58 address format
    static XPRIVATE_KEY_VERSIONS = new consts_js_1.XPrivateKeyVersions({
        P2PKH: 0x0488ade4
    });
    static XPUBLIC_KEY_VERSIONS = new consts_js_1.XPublicKeyVersions({
        P2PKH: 0x0488b21e
    });
}
exports.Mainnet = Mainnet;
class Polkadot extends cryptocurrency_js_1.Cryptocurrency {
    static NAME = 'Polkadot';
    static SYMBOL = 'DOT';
    static INFO = new consts_js_1.Info({
        SOURCE_CODE: 'https://github.com/paritytech/polkadot-sdk',
        WHITEPAPER: 'https://polkadot.com/papers/Polkadot-whitepaper.pdf',
        WEBSITES: [
            'https://polkadot.com'
        ]
    });
    static ECC = index_js_1.SLIP10Ed25519ECC;
    static COIN_TYPE = slip44_js_1.CoinTypes.Polkadot;
    static SUPPORT_BIP38 = false;
    static NETWORKS = new consts_js_1.Networks({
        MAINNET: Mainnet
    });
    static DEFAULT_NETWORK = Polkadot.NETWORKS.MAINNET;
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
    // SLIP-0010 Ed25519 only defines hardened derivation, and the change and address levels of the
    // BIP44 HD are never hardened, so it would derive addresses that no other wallet can restore.
    static HDS = new consts_js_1.HDs([
        'BIP32'
    ]);
    static DEFAULT_HD = Polkadot.HDS.BIP32;
    // Path of Ed25519 wallets that use BIP39 seeds, such as Trust Wallet. It isn't applied
    // automatically; derive it with new CustomDerivation({ path: Polkadot.DEFAULT_PATH }) on the BIP32 HD.
    static DEFAULT_PATH = `m/44'/${Polkadot.COIN_TYPE}'/0'/0'/0'`;
    static ADDRESSES = new consts_js_1.Addresses({
        POLKADOT: 'Polkadot'
    });
    static DEFAULT_ADDRESS = Polkadot.ADDRESSES.POLKADOT;
    static SEMANTICS = ['p2pkh'];
    static DEFAULT_SEMANTIC = 'p2pkh';
    static PARAMS = new consts_js_1.Params({
        CHECKSUM_PREFIX: 'SS58PRE',
        CHECKSUM_LENGTH: 2
    });
}
exports.Polkadot = Polkadot;
//# sourceMappingURL=polkadot.js.map