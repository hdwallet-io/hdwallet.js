// SPDX-License-Identifier: MIT
/** The base of every cryptocurrency: its networks, and the Base58 alphabet when it has its own. */
export class ICryptocurrency {
    static NETWORKS;
    static ALPHABET;
}
export class Adcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb0,
            addressPrefix: 0x17
        }
    };
}
export class Anon extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x0582
        }
    };
}
export class Argoneum extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xbf,
            addressPrefix: 0x32
        }
    };
}
export class Artax extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x97,
            addressPrefix: 0x17
        }
    };
}
export class Aryacoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x97,
            addressPrefix: 0x17
        }
    };
}
export class Asiacoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x97,
            addressPrefix: 0x17
        }
    };
}
export class Auroracoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x97,
            addressPrefix: 0x17
        }
    };
}
export class Avian extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x3c
        }
    };
}
export class Axe extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xcc,
            addressPrefix: 0x37
        }
    };
}
export class Bata extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xa4,
            addressPrefix: 0x19
        }
    };
}
export class BeetleCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x99,
            addressPrefix: 0x1a
        }
    };
}
export class BelaCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x99,
            addressPrefix: 0x19
        }
    };
}
export class Bismuth extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x4f545b
        },
        testnet: {
            wifPrefix: 0xef,
            addressPrefix: 0x017ab685
        }
    };
}
export class BitCloud extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x99,
            addressPrefix: 0x19
        }
    };
}
export class Bitcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x00
        },
        testnet: {
            wifPrefix: 0xef,
            addressPrefix: 0x6f
        },
        regtest: {
            wifPrefix: 0xef,
            addressPrefix: 0x6f
        }
    };
    static ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
}
export class BitcoinAtom extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x17
        }
    };
}
export class BitcoinGold extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x26
        }
    };
}
export class BitcoinGreen extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x2e,
            addressPrefix: 0x26
        }
    };
}
export class BitcoinPlus extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x99,
            addressPrefix: 0x19
        }
    };
}
export class BitcoinPrivate extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x1325
        },
        testnet: {
            wifPrefix: 0xef,
            addressPrefix: 0x1957
        }
    };
}
export class BitcoinSV extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x00
        }
    };
}
export class BitcoinZ extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x1cb8
        }
    };
}
export class Bitcore extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x03
        }
    };
}
export class BitSend extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xcc,
            addressPrefix: 0x66
        }
    };
}
export class Blackcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x99,
            addressPrefix: 0x19
        }
    };
}
export class Blocknode extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x4b,
            addressPrefix: 0x19
        },
        testnet: {
            wifPrefix: 0x89,
            addressPrefix: 0x55
        }
    };
}
export class BlockStamp extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x00
        }
    };
}
export class Bolivarcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xd5,
            addressPrefix: 0x55
        }
    };
}
export class BritCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x99,
            addressPrefix: 0x19
        }
    };
}
export class CanadaeCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x9c,
            addressPrefix: 0x1c
        }
    };
}
export class Cannacoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x9c,
            addressPrefix: 0x1c
        }
    };
}
export class Clams extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x85,
            addressPrefix: 0x89
        }
    };
}
export class ClubCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x99,
            addressPrefix: 0x1c
        }
    };
}
export class Compcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x9c,
            addressPrefix: 0x1c
        }
    };
}
export class CPUChain extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x1c
        }
    };
}
export class CranePay extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x7b,
            addressPrefix: 0x1c
        }
    };
}
export class Crave extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x99,
            addressPrefix: 0x46
        }
    };
}
export class Dash extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xcc,
            addressPrefix: 0x4c
        },
        testnet: {
            wifPrefix: 0xef,
            addressPrefix: 0x8c
        }
    };
}
export class DeepOnion extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x9f,
            addressPrefix: 0x1f
        }
    };
}
export class Defcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x9e,
            addressPrefix: 0x1e
        }
    };
}
export class Denarius extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x9e,
            addressPrefix: 0x1e
        }
    };
}
export class Diamond extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xda,
            addressPrefix: 0x5a
        }
    };
}
export class DigiByte extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x1e
        }
    };
}
export class Digitalcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x9e,
            addressPrefix: 0x1e
        }
    };
}
export class Divi extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xd4,
            addressPrefix: 0x1e
        },
        testnet: {
            wifPrefix: 0xd4,
            addressPrefix: 0x1e
        }
    };
}
export class Dogecoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xf1,
            addressPrefix: 0x1e
        },
        testnet: {
            wifPrefix: 0xf1,
            addressPrefix: 0x71
        }
    };
}
export class Ecoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xdc,
            addressPrefix: 0x5c
        }
    };
}
export class EDRCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xdd,
            addressPrefix: 0x5d
        }
    };
}
export class eGulden extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb0,
            addressPrefix: 0x30
        }
    };
}
export class Einsteinium extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xa1,
            addressPrefix: 0x21
        }
    };
}
export class Elastos extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x21
        }
    };
}
export class Energi extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x6a,
            addressPrefix: 0x21
        }
    };
}
export class EuropeCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xa8,
            addressPrefix: 0x21
        }
    };
}
export class Evrmore extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x21
        },
        testnet: {
            wifPrefix: 0xef,
            addressPrefix: 0x6f
        }
    };
}
export class ExclusiveCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xa1,
            addressPrefix: 0x21
        }
    };
}
export class Feathercoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x8e,
            addressPrefix: 0x0e
        }
    };
}
export class Firo extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xd2,
            addressPrefix: 0x52
        }
    };
}
export class Firstcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xa3,
            addressPrefix: 0x23
        }
    };
}
export class FIX extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x3c,
            addressPrefix: 0x23
        },
        testnet: {
            wifPrefix: 0xed,
            addressPrefix: 0x4c
        }
    };
}
export class Flashcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xc4,
            addressPrefix: 0x44
        }
    };
}
export class Flux extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x1cb8
        }
    };
}
export class Foxdcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x23
        },
        testnet: {
            wifPrefix: 0xef,
            addressPrefix: 0x5f
        }
    };
}
export class FujiCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xa4,
            addressPrefix: 0x24
        }
    };
}
export class GameCredits extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xa6,
            addressPrefix: 0x26
        }
    };
}
export class GCRCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x9a,
            addressPrefix: 0x26
        }
    };
}
export class GoByte extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xc6,
            addressPrefix: 0x26
        }
    };
}
export class Gridcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xbe,
            addressPrefix: 0x3e
        }
    };
}
export class GroestlCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x24
        },
        testnet: {
            wifPrefix: 0xef,
            addressPrefix: 0x6f
        }
    };
}
export class Gulden extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x62,
            addressPrefix: 0x26
        }
    };
}
export class Helleniccoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb0,
            addressPrefix: 0x30
        }
    };
}
export class Hempcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xa8,
            addressPrefix: 0x28
        }
    };
}
export class Horizen extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x2089
        }
    };
}
export class Hush extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x1cb8
        }
    };
}
export class InsaneCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x37,
            addressPrefix: 0x66
        }
    };
}
export class InternetOfPeople extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x31,
            addressPrefix: 0x75
        }
    };
}
export class IXCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x8a
        }
    };
}
export class Jumbucks extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xab,
            addressPrefix: 0x2b
        }
    };
}
export class Kobocoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xa3,
            addressPrefix: 0x23
        }
    };
}
export class Komodo extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xbc,
            addressPrefix: 0x3c
        }
    };
}
export class Landcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb0,
            addressPrefix: 0x30
        }
    };
}
export class LBRYCredits extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x1c,
            addressPrefix: 0x55
        }
    };
}
export class Linx extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xcb,
            addressPrefix: 0x4b
        }
    };
}
export class Litecoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb0,
            addressPrefix: 0x30
        },
        testnet: {
            wifPrefix: 0xef,
            addressPrefix: 0x6f
        }
    };
}
export class LitecoinCash extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb0,
            addressPrefix: 0x1c
        }
    };
}
export class LitecoinZ extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x0ab3
        }
    };
}
export class Lkrcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb0,
            addressPrefix: 0x30
        }
    };
}
export class Lynx extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xad,
            addressPrefix: 0x2d
        }
    };
}
export class Mazacoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xe0,
            addressPrefix: 0x32
        }
    };
}
export class Megacoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb2,
            addressPrefix: 0x32
        }
    };
}
export class Minexcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x4b
        }
    };
}
export class Monacoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb0,
            addressPrefix: 0x32
        }
    };
}
export class Monk extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x37,
            addressPrefix: 0x33
        }
    };
}
export class Myriadcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb2,
            addressPrefix: 0x32
        }
    };
}
export class Namecoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x34
        }
    };
}
export class Navcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x96,
            addressPrefix: 0x35
        }
    };
}
export class Neblio extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb5,
            addressPrefix: 0x35
        }
    };
}
export class Neoscoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb1,
            addressPrefix: 0x35
        }
    };
}
export class Neurocoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb5,
            addressPrefix: 0x35
        }
    };
}
export class NewYorkCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xbc,
            addressPrefix: 0x3c
        }
    };
}
export class NIX extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x26
        }
    };
}
export class Novacoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x88,
            addressPrefix: 0x08
        }
    };
}
export class NuBits extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x96,
            addressPrefix: 0x19
        }
    };
}
export class NuShares extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x95,
            addressPrefix: 0x3f
        }
    };
}
export class OKCash extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x03,
            addressPrefix: 0x37
        }
    };
}
export class Omni extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x00
        },
        testnet: {
            wifPrefix: 0xef,
            addressPrefix: 0x6f
        }
    };
}
export class Onix extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xcb,
            addressPrefix: 0x4b
        }
    };
}
export class Particl extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x6c,
            addressPrefix: 0x38
        }
    };
}
export class Peercoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb7,
            addressPrefix: 0x37
        }
    };
}
export class Pesobit extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb7,
            addressPrefix: 0x37
        }
    };
}
export class Phore extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xd4,
            addressPrefix: 0x37
        }
    };
}
export class Pinkcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x83,
            addressPrefix: 0x03
        }
    };
}
export class Pivx extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xd4,
            addressPrefix: 0x1e
        },
        testnet: {
            wifPrefix: 0xef,
            addressPrefix: 0x8b
        }
    };
}
export class PoSWCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb7,
            addressPrefix: 0x37
        }
    };
}
export class Potcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb7,
            addressPrefix: 0x37
        }
    };
}
export class ProjectCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x75,
            addressPrefix: 0x37
        }
    };
}
export class Putincoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb7,
            addressPrefix: 0x37
        }
    };
}
export class Qtum extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x3a
        },
        testnet: {
            wifPrefix: 0xef,
            addressPrefix: 0x78
        }
    };
}
export class Rapids extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x2e,
            addressPrefix: 0x3d
        }
    };
}
export class Ravencoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x3c
        },
        testnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x6f
        }
    };
}
export class Reddcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xbd,
            addressPrefix: 0x3d
        }
    };
}
export class Ripple extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x00
        }
    };
    static ALPHABET = 'rpshnaf39wBUDNEGHJKLM4PQRST7VWXYZ2bcdeCg65jkm8oFqi1tuvAxyz';
}
export class Ritocoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x8b,
            addressPrefix: 0x19
        }
    };
}
export class RSK extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x00
        },
        testnet: {
            wifPrefix: 0xef,
            addressPrefix: 0x6f
        }
    };
}
export class Rubycoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xbc,
            addressPrefix: 0x3c
        }
    };
}
export class Safecoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xbd,
            addressPrefix: 0x3d
        }
    };
}
export class Saluscoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xbf,
            addressPrefix: 0x3f
        }
    };
}
export class Scribe extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x6e,
            addressPrefix: 0x3c
        }
    };
}
export class ShadowCash extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xbf,
            addressPrefix: 0x3f
        },
        testnet: {
            wifPrefix: 0xff,
            addressPrefix: 0x7f
        }
    };
}
export class Slimcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x46,
            addressPrefix: 0x3f
        },
        testnet: {
            wifPrefix: 0x57,
            addressPrefix: 0x6f
        }
    };
}
export class Smileycoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x05,
            addressPrefix: 0x19
        }
    };
}
export class Solarcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x92,
            addressPrefix: 0x12
        }
    };
}
export class Stash extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xcc,
            addressPrefix: 0x4c
        },
        testnet: {
            wifPrefix: 0xef,
            addressPrefix: 0x8c
        }
    };
}
export class Stratis extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xbf,
            addressPrefix: 0x3f
        },
        testnet: {
            wifPrefix: 0xbf,
            addressPrefix: 0x41
        }
    };
}
export class Sugarchain extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x3f
        },
        testnet: {
            wifPrefix: 0xef,
            addressPrefix: 0x42
        }
    };
}
export class Syscoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x3f
        }
    };
}
export class ThoughtAI extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x7b,
            addressPrefix: 0x07
        }
    };
}
export class TOACoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xc1,
            addressPrefix: 0x41
        }
    };
}
export class TWINS extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x42,
            addressPrefix: 0x49
        },
        testnet: {
            wifPrefix: 0xed,
            addressPrefix: 0x4c
        }
    };
}
export class UltimateSecureCash extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xbf,
            addressPrefix: 0x44
        }
    };
}
export class Unobtanium extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xe0,
            addressPrefix: 0x82
        }
    };
}
export class Vcash extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xc7,
            addressPrefix: 0x47
        }
    };
}
export class Verge extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x9e,
            addressPrefix: 0x1e
        }
    };
}
export class Vertcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x47
        }
    };
}
export class Viacoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xc7,
            addressPrefix: 0x47
        },
        testnet: {
            wifPrefix: 0xff,
            addressPrefix: 0x7f
        }
    };
}
export class Vivo extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xc6,
            addressPrefix: 0x46
        }
    };
}
export class Voxels extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xc6,
            addressPrefix: 0x46
        }
    };
}
export class VirtualCash extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xc7,
            addressPrefix: 0x47
        }
    };
}
export class Wagerr extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xc7,
            addressPrefix: 0x49
        }
    };
}
export class Whitecoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xc9,
            addressPrefix: 0x49
        }
    };
}
export class Wincoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xc9,
            addressPrefix: 0x49
        }
    };
}
export class XUEZ extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xd4,
            addressPrefix: 0x4b
        }
    };
}
export class Ycash extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x1c28
        }
    };
}
export class Zcash extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x1cb8
        },
        testnet: {
            wifPrefix: 0xef,
            addressPrefix: 0x1d25
        }
    };
}
export class ZClassic extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x1cb8
        }
    };
}
export class Zetacoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xe0,
            addressPrefix: 0x50
        }
    };
}
export class ZooBC extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x00
        }
    };
}
/** Every cryptocurrency above, by class name. */
export const CRYPTOCURRENCIES = {
    Adcoin,
    Anon,
    Argoneum,
    Artax,
    Aryacoin,
    Asiacoin,
    Auroracoin,
    Avian,
    Axe,
    Bata,
    BeetleCoin,
    BelaCoin,
    Bismuth,
    BitCloud,
    Bitcoin,
    BitcoinAtom,
    BitcoinGold,
    BitcoinGreen,
    BitcoinPlus,
    BitcoinPrivate,
    BitcoinSV,
    BitcoinZ,
    Bitcore,
    BitSend,
    Blackcoin,
    Blocknode,
    BlockStamp,
    Bolivarcoin,
    BritCoin,
    CanadaeCoin,
    Cannacoin,
    Clams,
    ClubCoin,
    Compcoin,
    CPUChain,
    CranePay,
    Crave,
    Dash,
    DeepOnion,
    Defcoin,
    Denarius,
    Diamond,
    DigiByte,
    Digitalcoin,
    Divi,
    Dogecoin,
    Ecoin,
    EDRCoin,
    eGulden,
    Einsteinium,
    Elastos,
    Energi,
    EuropeCoin,
    Evrmore,
    ExclusiveCoin,
    Feathercoin,
    Firo,
    Firstcoin,
    FIX,
    Flashcoin,
    Flux,
    Foxdcoin,
    FujiCoin,
    GameCredits,
    GCRCoin,
    GoByte,
    Gridcoin,
    GroestlCoin,
    Gulden,
    Helleniccoin,
    Hempcoin,
    Horizen,
    Hush,
    InsaneCoin,
    InternetOfPeople,
    IXCoin,
    Jumbucks,
    Kobocoin,
    Komodo,
    Landcoin,
    LBRYCredits,
    Linx,
    Litecoin,
    LitecoinCash,
    LitecoinZ,
    Lkrcoin,
    Lynx,
    Mazacoin,
    Megacoin,
    Minexcoin,
    Monacoin,
    Monk,
    Myriadcoin,
    Namecoin,
    Navcoin,
    Neblio,
    Neoscoin,
    Neurocoin,
    NewYorkCoin,
    NIX,
    Novacoin,
    NuBits,
    NuShares,
    OKCash,
    Omni,
    Onix,
    Particl,
    Peercoin,
    Pesobit,
    Phore,
    Pinkcoin,
    Pivx,
    PoSWCoin,
    Potcoin,
    ProjectCoin,
    Putincoin,
    Qtum,
    Rapids,
    Ravencoin,
    Reddcoin,
    Ripple,
    Ritocoin,
    RSK,
    Rubycoin,
    Safecoin,
    Saluscoin,
    Scribe,
    ShadowCash,
    Slimcoin,
    Smileycoin,
    Solarcoin,
    Stash,
    Stratis,
    Sugarchain,
    Syscoin,
    ThoughtAI,
    TOACoin,
    TWINS,
    UltimateSecureCash,
    Unobtanium,
    Vcash,
    Verge,
    Vertcoin,
    Viacoin,
    Vivo,
    Voxels,
    VirtualCash,
    Wagerr,
    Whitecoin,
    Wincoin,
    XUEZ,
    Ycash,
    Zcash,
    ZClassic,
    Zetacoin,
    ZooBC
};
//# sourceMappingURL=cryptocurrencies.js.map