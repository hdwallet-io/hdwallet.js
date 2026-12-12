import { SLIP10Secp256k1ECC } from '../eccs/index.js';
import { Info, WitnessVersions, Entropies, Mnemonics, Seeds, HDs, Addresses, Networks, XPrivateKeyVersions, XPublicKeyVersions } from '../consts.js';
import { Cryptocurrency, Network } from './cryptocurrency.js';
export declare class Mainnet extends Network {
    static NAME: string;
    static PUBLIC_KEY_ADDRESS_PREFIX: number;
    static SCRIPT_ADDRESS_PREFIX: number;
    static HRP: string;
    static WITNESS_VERSIONS: WitnessVersions;
    static XPRIVATE_KEY_VERSIONS: XPrivateKeyVersions;
    static XPUBLIC_KEY_VERSIONS: XPublicKeyVersions;
    static MESSAGE_PREFIX: string;
    static WIF_PREFIX: number;
}
export declare class Testnet extends Network {
    static NAME: string;
    static PUBLIC_KEY_ADDRESS_PREFIX: number;
    static SCRIPT_ADDRESS_PREFIX: number;
    static HRP: string;
    static WITNESS_VERSIONS: WitnessVersions;
    static XPRIVATE_KEY_VERSIONS: XPrivateKeyVersions;
    static XPUBLIC_KEY_VERSIONS: XPublicKeyVersions;
    static MESSAGE_PREFIX: string;
    static WIF_PREFIX: number;
}
export declare class GroestlCoin extends Cryptocurrency {
    static NAME: string;
    static SYMBOL: string;
    static INFO: Info;
    static ECC: typeof SLIP10Secp256k1ECC;
    static COIN_TYPE: number;
    static SUPPORT_BIP38: boolean;
    static NETWORKS: Networks;
    static DEFAULT_NETWORK: any;
    static ENTROPIES: Entropies;
    static MNEMONICS: Mnemonics;
    static SEEDS: Seeds;
    static HDS: HDs;
    static DEFAULT_HD: any;
    static DEFAULT_PATH: string;
    static ADDRESSES: Addresses;
    static DEFAULT_ADDRESS: any;
    static SEMANTICS: string[];
    static DEFAULT_SEMANTIC: string;
}
//# sourceMappingURL=groestlcoin.d.ts.map