// SPDX-License-Identifier: MIT
import { CoinTypes } from '../slip44.js';
import { SLIP10Secp256k1ECC } from '../eccs/index.js';
import { Info, Entropies, Mnemonics, Seeds, HDs, Addresses, Networks, XPrivateKeyVersions, XPublicKeyVersions } from '../consts.js';
import { Cryptocurrency, Network } from './cryptocurrency.js';
export class Mainnet extends Network {
    static NAME = 'mainnet';
    static HRP = 'zil';
    static XPRIVATE_KEY_VERSIONS = new XPrivateKeyVersions({
        P2PKH: 0x0488ade4
    });
    static XPUBLIC_KEY_VERSIONS = new XPublicKeyVersions({
        P2PKH: 0x0488b21e
    });
    static WIF_PREFIX = 0x80;
}
export class Zilliqa extends Cryptocurrency {
    static NAME = 'Zilliqa';
    static SYMBOL = 'ZIL';
    static INFO = new Info({
        SOURCE_CODE: 'https://github.com/Zilliqa/Zilliqa',
        WHITEPAPER: 'https://docs.zilliqa.com/whitepaper.pdf',
        WEBSITES: [
            'https://www.zilliqa.com'
        ]
    });
    static ECC = SLIP10Secp256k1ECC;
    static COIN_TYPE = CoinTypes.Zilliqa;
    static SUPPORT_BIP38 = false;
    static NETWORKS = new Networks({
        MAINNET: Mainnet
    });
    static DEFAULT_NETWORK = Zilliqa.NETWORKS.MAINNET;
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
    static DEFAULT_HD = Zilliqa.HDS.BIP44;
    static DEFAULT_PATH = `m/44'/${Zilliqa.COIN_TYPE}'/0'/0/0`;
    static ADDRESSES = new Addresses({
        ZILLIQA: 'Zilliqa'
    });
    static DEFAULT_ADDRESS = Zilliqa.ADDRESSES.ZILLIQA;
    static SEMANTICS = ['p2pkh'];
    static DEFAULT_SEMANTIC = 'p2pkh';
}
//# sourceMappingURL=zilliqa.js.map