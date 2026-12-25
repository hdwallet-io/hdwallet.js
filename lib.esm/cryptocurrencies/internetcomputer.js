// SPDX-License-Identifier: MIT
import { CoinTypes } from '../slip44.js';
import { SLIP10Secp256k1ECC } from '../eccs/index.js';
import { Info, Entropies, Mnemonics, Seeds, HDs, Addresses, AddressTypes, Networks, Params, XPrivateKeyVersions, XPublicKeyVersions } from '../consts.js';
import { Cryptocurrency, Network } from './cryptocurrency.js';
export class Mainnet extends Network {
    static NAME = 'mainnet';
    static XPRIVATE_KEY_VERSIONS = new XPrivateKeyVersions({
        P2PKH: 0x0488ade4
    });
    static XPUBLIC_KEY_VERSIONS = new XPublicKeyVersions({
        P2PKH: 0x0488b21e
    });
    static WIF_PREFIX = 0x80;
}
export class InternetComputer extends Cryptocurrency {
    static NAME = 'Internet-Computer';
    static SYMBOL = 'ICP';
    static INFO = new Info({
        SOURCE_CODE: 'https://github.com/dfinity/ic',
        WHITEPAPER: 'https://internetcomputer.org/whitepaper.pdf',
        WEBSITES: [
            'https://internetcomputer.org'
        ]
    });
    static ECC = SLIP10Secp256k1ECC;
    static COIN_TYPE = CoinTypes.InternetComputer;
    static SUPPORT_BIP38 = false;
    static NETWORKS = new Networks({
        MAINNET: Mainnet
    });
    static DEFAULT_NETWORK = InternetComputer.NETWORKS.MAINNET;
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
    static DEFAULT_HD = InternetComputer.HDS.BIP44;
    static DEFAULT_PATH = `m/44'/${InternetComputer.COIN_TYPE}'/0'/0/0`;
    static ADDRESSES = new Addresses({
        INTERNET_COMPUTER: 'Internet-Computer'
    });
    static DEFAULT_ADDRESS = InternetComputer.ADDRESSES.INTERNET_COMPUTER;
    // The account identifier is what Trust Wallet and exchanges show, the principal is
    // what the NNS dapp shows; both are made from the same public key
    static ADDRESS_TYPES = new AddressTypes({
        ACCOUNT_ID: 'account-id',
        PRINCIPAL: 'principal'
    });
    static DEFAULT_ADDRESS_TYPE = InternetComputer.ADDRESS_TYPES.ACCOUNT_ID;
    static SEMANTICS = ['p2pkh'];
    static DEFAULT_SEMANTIC = 'p2pkh';
    static PARAMS = new Params({
        // DER prefix of a secp256k1 SubjectPublicKeyInfo, followed by the 65-byte uncompressed public key
        DER_PUBLIC_KEY_PREFIX: '3056301006072a8648ce3d020106052b8104000a034200',
        SELF_AUTHENTICATING_TAG: 0x02,
        ACCOUNT_ID_DOMAIN_SEPARATOR: '\x0aaccount-id'
    });
}
//# sourceMappingURL=internetcomputer.js.map