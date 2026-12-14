/**
 * The cryptocurrencies BIP38 supports, each with the Wallet Import Format (WIF) and
 * Pay-to-PubKey-Hash (P2PKH) address prefixes of its networks, as python-bip38 has them.
 */
/** The prefixes of one network of a cryptocurrency. */
export interface NetworkPrefixes {
    /** Wallet Import Format (WIF) prefix. */
    wifPrefix: number;
    /** Pay-to-PubKey-Hash (P2PKH) address prefix. */
    addressPrefix: number;
}
/** The base of every cryptocurrency: its networks, and the Base58 alphabet when it has its own. */
export declare class ICryptocurrency {
    static NETWORKS: Record<string, NetworkPrefixes>;
    static ALPHABET?: string;
}
export declare class Adcoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Anon extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Argoneum extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Artax extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Aryacoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Asiacoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Auroracoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Avian extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Axe extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Bata extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class BeetleCoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class BelaCoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Bismuth extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class BitCloud extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Bitcoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        regtest: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
    static ALPHABET: string;
}
export declare class BitcoinAtom extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class BitcoinGold extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class BitcoinGreen extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class BitcoinPlus extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class BitcoinPrivate extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class BitcoinSV extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class BitcoinZ extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Bitcore extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class BitSend extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Blackcoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Blocknode extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class BlockStamp extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Bolivarcoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class BritCoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class CanadaeCoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Cannacoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Clams extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class ClubCoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Compcoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class CPUChain extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class CranePay extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Crave extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Dash extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class DeepOnion extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Defcoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Denarius extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Diamond extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class DigiByte extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Digitalcoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Divi extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Dogecoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Ecoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class EDRCoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class eGulden extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Einsteinium extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Elastos extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Energi extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class EuropeCoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Evrmore extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class ExclusiveCoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Feathercoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Firo extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Firstcoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class FIX extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Flashcoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Flux extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Foxdcoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class FujiCoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class GameCredits extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class GCRCoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class GoByte extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Gridcoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class GroestlCoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Gulden extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Helleniccoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Hempcoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Horizen extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Hush extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class InsaneCoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class InternetOfPeople extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class IXCoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Jumbucks extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Kobocoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Komodo extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Landcoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class LBRYCredits extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Linx extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Litecoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class LitecoinCash extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class LitecoinZ extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Lkrcoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Lynx extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Mazacoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Megacoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Minexcoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Monacoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Monk extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Myriadcoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Namecoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Navcoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Neblio extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Neoscoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Neurocoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class NewYorkCoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class NIX extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Novacoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class NuBits extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class NuShares extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class OKCash extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Omni extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Onix extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Particl extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Peercoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Pesobit extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Phore extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Pinkcoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Pivx extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class PoSWCoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Potcoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class ProjectCoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Putincoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Qtum extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Rapids extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Ravencoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Reddcoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Ripple extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
    static ALPHABET: string;
}
export declare class Ritocoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class RSK extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Rubycoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Safecoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Saluscoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Scribe extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class ShadowCash extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Slimcoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Smileycoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Solarcoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Stash extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Stratis extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Sugarchain extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Syscoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class ThoughtAI extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class TOACoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class TWINS extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class UltimateSecureCash extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Unobtanium extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Vcash extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Verge extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Vertcoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Viacoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Vivo extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Voxels extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class VirtualCash extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Wagerr extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Whitecoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Wincoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class XUEZ extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Ycash extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Zcash extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
        testnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class ZClassic extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class Zetacoin extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
export declare class ZooBC extends ICryptocurrency {
    static NETWORKS: {
        mainnet: {
            wifPrefix: number;
            addressPrefix: number;
        };
    };
}
/** Every cryptocurrency above, by class name. */
export declare const CRYPTOCURRENCIES: Record<string, typeof ICryptocurrency>;
//# sourceMappingURL=cryptocurrencies.d.ts.map