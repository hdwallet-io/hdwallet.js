// SPDX-License-Identifier: MIT
import { CoinTypes } from '../slip44.js';
import { SLIP10Secp256k1ECC } from '../eccs/index.js';
import { Info, Entropies, Mnemonics, Seeds, HDs, Addresses, Networks, XPrivateKeyVersions, XPublicKeyVersions } from '../consts.js';
import { Cryptocurrency, Network } from './cryptocurrency.js';
export class Mainnet extends Network {
    static NAME = 'mainnet';
    static PUBLIC_KEY_ADDRESS_PREFIX = 0x30;
    static SCRIPT_ADDRESS_PREFIX = 0x55;
    static XPRIVATE_KEY_VERSIONS = new XPrivateKeyVersions({
        P2PKH: 0x0488ade4,
        P2SH: 0x0488ade4
    });
    static XPUBLIC_KEY_VERSIONS = new XPublicKeyVersions({
        P2PKH: 0x0488b21e,
        P2SH: 0x0488b21e
    });
    static MESSAGE_PREFIX = '\x18LKRcoin Signed Message:\n';
    static WIF_PREFIX = 0xb0;
}
export class Lkrcoin extends Cryptocurrency {
    static NAME = 'Lkrcoin';
    static SYMBOL = 'LKR';
    static INFO = new Info({
        SOURCE_CODE: 'https://github.com/LKRcoin/lkrcoin',
        WHITEPAPER: 'https://lkrcoin.io/draft/WhitePaper.pdf',
        WEBSITES: [
            'https://lkrcoin.io'
        ]
    });
    static ECC = SLIP10Secp256k1ECC;
    static COIN_TYPE = CoinTypes.Lkrcoin;
    static SUPPORT_BIP38 = true;
    static NETWORKS = new Networks({
        MAINNET: Mainnet
    });
    static DEFAULT_NETWORK = Lkrcoin.NETWORKS.MAINNET;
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
    static DEFAULT_HD = Lkrcoin.HDS.BIP44;
    static DEFAULT_PATH = `m/44'/${Lkrcoin.COIN_TYPE}'/0'/0/0`;
    static ADDRESSES = new Addresses([
        'P2PKH',
        'P2SH'
    ]);
    static DEFAULT_ADDRESS = Lkrcoin.ADDRESSES.P2PKH;
    static SEMANTICS = ['p2pkh', 'p2sh'];
    static DEFAULT_SEMANTIC = 'p2pkh';
}
//# sourceMappingURL=lkrcoin.js.map