"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.eGulden = exports.EDRCoin = exports.Ecoin = exports.Dogecoin = exports.Divi = exports.Digitalcoin = exports.DigiByte = exports.Diamond = exports.Denarius = exports.Defcoin = exports.DeepOnion = exports.Dash = exports.Crave = exports.CranePay = exports.CPUChain = exports.Compcoin = exports.ClubCoin = exports.Clams = exports.Cannacoin = exports.CanadaeCoin = exports.BritCoin = exports.Bolivarcoin = exports.BlockStamp = exports.Blocknode = exports.Blackcoin = exports.BitSend = exports.Bitcore = exports.BitcoinZ = exports.BitcoinSV = exports.BitcoinPrivate = exports.BitcoinPlus = exports.BitcoinGreen = exports.BitcoinGold = exports.BitcoinAtom = exports.Bitcoin = exports.BitCloud = exports.Bismuth = exports.BelaCoin = exports.BeetleCoin = exports.Bata = exports.Axe = exports.Avian = exports.Auroracoin = exports.Asiacoin = exports.Aryacoin = exports.Artax = exports.Argoneum = exports.Anon = exports.Adcoin = exports.ICryptocurrency = void 0;
exports.NewYorkCoin = exports.Neurocoin = exports.Neoscoin = exports.Neblio = exports.Navcoin = exports.Namecoin = exports.Myriadcoin = exports.Monk = exports.Monacoin = exports.Minexcoin = exports.Megacoin = exports.Mazacoin = exports.Lynx = exports.Lkrcoin = exports.LitecoinZ = exports.LitecoinCash = exports.Litecoin = exports.Linx = exports.LBRYCredits = exports.Landcoin = exports.Komodo = exports.Kobocoin = exports.Jumbucks = exports.IXCoin = exports.InternetOfPeople = exports.InsaneCoin = exports.Hush = exports.Horizen = exports.Hempcoin = exports.Helleniccoin = exports.Gulden = exports.GroestlCoin = exports.Gridcoin = exports.GoByte = exports.GCRCoin = exports.GameCredits = exports.FujiCoin = exports.Foxdcoin = exports.Flux = exports.Flashcoin = exports.FIX = exports.Firstcoin = exports.Firo = exports.Feathercoin = exports.ExclusiveCoin = exports.Evrmore = exports.EuropeCoin = exports.Energi = exports.Elastos = exports.Einsteinium = void 0;
exports.Whitecoin = exports.Wagerr = exports.VirtualCash = exports.Voxels = exports.Vivo = exports.Viacoin = exports.Vertcoin = exports.Verge = exports.Vcash = exports.Unobtanium = exports.UltimateSecureCash = exports.TWINS = exports.TOACoin = exports.ThoughtAI = exports.Syscoin = exports.Sugarchain = exports.Stratis = exports.Stash = exports.Solarcoin = exports.Smileycoin = exports.Slimcoin = exports.ShadowCash = exports.Scribe = exports.Saluscoin = exports.Safecoin = exports.Rubycoin = exports.RSK = exports.Ritocoin = exports.Ripple = exports.Reddcoin = exports.Ravencoin = exports.Rapids = exports.Qtum = exports.Putincoin = exports.ProjectCoin = exports.Potcoin = exports.PoSWCoin = exports.Pivx = exports.Pinkcoin = exports.Phore = exports.Pesobit = exports.Peercoin = exports.Particl = exports.Onix = exports.Omni = exports.OKCash = exports.NuShares = exports.NuBits = exports.Novacoin = exports.NIX = void 0;
exports.CRYPTOCURRENCIES = exports.ZooBC = exports.Zetacoin = exports.ZClassic = exports.Zcash = exports.Ycash = exports.XUEZ = exports.Wincoin = void 0;
/** The base of every cryptocurrency: its networks, and the Base58 alphabet when it has its own. */
class ICryptocurrency {
    static NETWORKS;
    static ALPHABET;
}
exports.ICryptocurrency = ICryptocurrency;
class Adcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb0,
            addressPrefix: 0x17
        }
    };
}
exports.Adcoin = Adcoin;
class Anon extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x0582
        }
    };
}
exports.Anon = Anon;
class Argoneum extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xbf,
            addressPrefix: 0x32
        }
    };
}
exports.Argoneum = Argoneum;
class Artax extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x97,
            addressPrefix: 0x17
        }
    };
}
exports.Artax = Artax;
class Aryacoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x97,
            addressPrefix: 0x17
        }
    };
}
exports.Aryacoin = Aryacoin;
class Asiacoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x97,
            addressPrefix: 0x17
        }
    };
}
exports.Asiacoin = Asiacoin;
class Auroracoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x97,
            addressPrefix: 0x17
        }
    };
}
exports.Auroracoin = Auroracoin;
class Avian extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x3c
        }
    };
}
exports.Avian = Avian;
class Axe extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xcc,
            addressPrefix: 0x37
        }
    };
}
exports.Axe = Axe;
class Bata extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xa4,
            addressPrefix: 0x19
        }
    };
}
exports.Bata = Bata;
class BeetleCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x99,
            addressPrefix: 0x1a
        }
    };
}
exports.BeetleCoin = BeetleCoin;
class BelaCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x99,
            addressPrefix: 0x19
        }
    };
}
exports.BelaCoin = BelaCoin;
class Bismuth extends ICryptocurrency {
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
exports.Bismuth = Bismuth;
class BitCloud extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x99,
            addressPrefix: 0x19
        }
    };
}
exports.BitCloud = BitCloud;
class Bitcoin extends ICryptocurrency {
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
exports.Bitcoin = Bitcoin;
class BitcoinAtom extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x17
        }
    };
}
exports.BitcoinAtom = BitcoinAtom;
class BitcoinGold extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x26
        }
    };
}
exports.BitcoinGold = BitcoinGold;
class BitcoinGreen extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x2e,
            addressPrefix: 0x26
        }
    };
}
exports.BitcoinGreen = BitcoinGreen;
class BitcoinPlus extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x99,
            addressPrefix: 0x19
        }
    };
}
exports.BitcoinPlus = BitcoinPlus;
class BitcoinPrivate extends ICryptocurrency {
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
exports.BitcoinPrivate = BitcoinPrivate;
class BitcoinSV extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x00
        }
    };
}
exports.BitcoinSV = BitcoinSV;
class BitcoinZ extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x1cb8
        }
    };
}
exports.BitcoinZ = BitcoinZ;
class Bitcore extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x03
        }
    };
}
exports.Bitcore = Bitcore;
class BitSend extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xcc,
            addressPrefix: 0x66
        }
    };
}
exports.BitSend = BitSend;
class Blackcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x99,
            addressPrefix: 0x19
        }
    };
}
exports.Blackcoin = Blackcoin;
class Blocknode extends ICryptocurrency {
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
exports.Blocknode = Blocknode;
class BlockStamp extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x00
        }
    };
}
exports.BlockStamp = BlockStamp;
class Bolivarcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xd5,
            addressPrefix: 0x55
        }
    };
}
exports.Bolivarcoin = Bolivarcoin;
class BritCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x99,
            addressPrefix: 0x19
        }
    };
}
exports.BritCoin = BritCoin;
class CanadaeCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x9c,
            addressPrefix: 0x1c
        }
    };
}
exports.CanadaeCoin = CanadaeCoin;
class Cannacoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x9c,
            addressPrefix: 0x1c
        }
    };
}
exports.Cannacoin = Cannacoin;
class Clams extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x85,
            addressPrefix: 0x89
        }
    };
}
exports.Clams = Clams;
class ClubCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x99,
            addressPrefix: 0x1c
        }
    };
}
exports.ClubCoin = ClubCoin;
class Compcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x9c,
            addressPrefix: 0x1c
        }
    };
}
exports.Compcoin = Compcoin;
class CPUChain extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x1c
        }
    };
}
exports.CPUChain = CPUChain;
class CranePay extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x7b,
            addressPrefix: 0x1c
        }
    };
}
exports.CranePay = CranePay;
class Crave extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x99,
            addressPrefix: 0x46
        }
    };
}
exports.Crave = Crave;
class Dash extends ICryptocurrency {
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
exports.Dash = Dash;
class DeepOnion extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x9f,
            addressPrefix: 0x1f
        }
    };
}
exports.DeepOnion = DeepOnion;
class Defcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x9e,
            addressPrefix: 0x1e
        }
    };
}
exports.Defcoin = Defcoin;
class Denarius extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x9e,
            addressPrefix: 0x1e
        }
    };
}
exports.Denarius = Denarius;
class Diamond extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xda,
            addressPrefix: 0x5a
        }
    };
}
exports.Diamond = Diamond;
class DigiByte extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x1e
        }
    };
}
exports.DigiByte = DigiByte;
class Digitalcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x9e,
            addressPrefix: 0x1e
        }
    };
}
exports.Digitalcoin = Digitalcoin;
class Divi extends ICryptocurrency {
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
exports.Divi = Divi;
class Dogecoin extends ICryptocurrency {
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
exports.Dogecoin = Dogecoin;
class Ecoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xdc,
            addressPrefix: 0x5c
        }
    };
}
exports.Ecoin = Ecoin;
class EDRCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xdd,
            addressPrefix: 0x5d
        }
    };
}
exports.EDRCoin = EDRCoin;
class eGulden extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb0,
            addressPrefix: 0x30
        }
    };
}
exports.eGulden = eGulden;
class Einsteinium extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xa1,
            addressPrefix: 0x21
        }
    };
}
exports.Einsteinium = Einsteinium;
class Elastos extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x21
        }
    };
}
exports.Elastos = Elastos;
class Energi extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x6a,
            addressPrefix: 0x21
        }
    };
}
exports.Energi = Energi;
class EuropeCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xa8,
            addressPrefix: 0x21
        }
    };
}
exports.EuropeCoin = EuropeCoin;
class Evrmore extends ICryptocurrency {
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
exports.Evrmore = Evrmore;
class ExclusiveCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xa1,
            addressPrefix: 0x21
        }
    };
}
exports.ExclusiveCoin = ExclusiveCoin;
class Feathercoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x8e,
            addressPrefix: 0x0e
        }
    };
}
exports.Feathercoin = Feathercoin;
class Firo extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xd2,
            addressPrefix: 0x52
        }
    };
}
exports.Firo = Firo;
class Firstcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xa3,
            addressPrefix: 0x23
        }
    };
}
exports.Firstcoin = Firstcoin;
class FIX extends ICryptocurrency {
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
exports.FIX = FIX;
class Flashcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xc4,
            addressPrefix: 0x44
        }
    };
}
exports.Flashcoin = Flashcoin;
class Flux extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x1cb8
        }
    };
}
exports.Flux = Flux;
class Foxdcoin extends ICryptocurrency {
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
exports.Foxdcoin = Foxdcoin;
class FujiCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xa4,
            addressPrefix: 0x24
        }
    };
}
exports.FujiCoin = FujiCoin;
class GameCredits extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xa6,
            addressPrefix: 0x26
        }
    };
}
exports.GameCredits = GameCredits;
class GCRCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x9a,
            addressPrefix: 0x26
        }
    };
}
exports.GCRCoin = GCRCoin;
class GoByte extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xc6,
            addressPrefix: 0x26
        }
    };
}
exports.GoByte = GoByte;
class Gridcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xbe,
            addressPrefix: 0x3e
        }
    };
}
exports.Gridcoin = Gridcoin;
class GroestlCoin extends ICryptocurrency {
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
exports.GroestlCoin = GroestlCoin;
class Gulden extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x62,
            addressPrefix: 0x26
        }
    };
}
exports.Gulden = Gulden;
class Helleniccoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb0,
            addressPrefix: 0x30
        }
    };
}
exports.Helleniccoin = Helleniccoin;
class Hempcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xa8,
            addressPrefix: 0x28
        }
    };
}
exports.Hempcoin = Hempcoin;
class Horizen extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x2089
        }
    };
}
exports.Horizen = Horizen;
class Hush extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x1cb8
        }
    };
}
exports.Hush = Hush;
class InsaneCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x37,
            addressPrefix: 0x66
        }
    };
}
exports.InsaneCoin = InsaneCoin;
class InternetOfPeople extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x31,
            addressPrefix: 0x75
        }
    };
}
exports.InternetOfPeople = InternetOfPeople;
class IXCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x8a
        }
    };
}
exports.IXCoin = IXCoin;
class Jumbucks extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xab,
            addressPrefix: 0x2b
        }
    };
}
exports.Jumbucks = Jumbucks;
class Kobocoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xa3,
            addressPrefix: 0x23
        }
    };
}
exports.Kobocoin = Kobocoin;
class Komodo extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xbc,
            addressPrefix: 0x3c
        }
    };
}
exports.Komodo = Komodo;
class Landcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb0,
            addressPrefix: 0x30
        }
    };
}
exports.Landcoin = Landcoin;
class LBRYCredits extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x1c,
            addressPrefix: 0x55
        }
    };
}
exports.LBRYCredits = LBRYCredits;
class Linx extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xcb,
            addressPrefix: 0x4b
        }
    };
}
exports.Linx = Linx;
class Litecoin extends ICryptocurrency {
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
exports.Litecoin = Litecoin;
class LitecoinCash extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb0,
            addressPrefix: 0x1c
        }
    };
}
exports.LitecoinCash = LitecoinCash;
class LitecoinZ extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x0ab3
        }
    };
}
exports.LitecoinZ = LitecoinZ;
class Lkrcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb0,
            addressPrefix: 0x30
        }
    };
}
exports.Lkrcoin = Lkrcoin;
class Lynx extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xad,
            addressPrefix: 0x2d
        }
    };
}
exports.Lynx = Lynx;
class Mazacoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xe0,
            addressPrefix: 0x32
        }
    };
}
exports.Mazacoin = Mazacoin;
class Megacoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb2,
            addressPrefix: 0x32
        }
    };
}
exports.Megacoin = Megacoin;
class Minexcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x4b
        }
    };
}
exports.Minexcoin = Minexcoin;
class Monacoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb0,
            addressPrefix: 0x32
        }
    };
}
exports.Monacoin = Monacoin;
class Monk extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x37,
            addressPrefix: 0x33
        }
    };
}
exports.Monk = Monk;
class Myriadcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb2,
            addressPrefix: 0x32
        }
    };
}
exports.Myriadcoin = Myriadcoin;
class Namecoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x34
        }
    };
}
exports.Namecoin = Namecoin;
class Navcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x96,
            addressPrefix: 0x35
        }
    };
}
exports.Navcoin = Navcoin;
class Neblio extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb5,
            addressPrefix: 0x35
        }
    };
}
exports.Neblio = Neblio;
class Neoscoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb1,
            addressPrefix: 0x35
        }
    };
}
exports.Neoscoin = Neoscoin;
class Neurocoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb5,
            addressPrefix: 0x35
        }
    };
}
exports.Neurocoin = Neurocoin;
class NewYorkCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xbc,
            addressPrefix: 0x3c
        }
    };
}
exports.NewYorkCoin = NewYorkCoin;
class NIX extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x26
        }
    };
}
exports.NIX = NIX;
class Novacoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x88,
            addressPrefix: 0x08
        }
    };
}
exports.Novacoin = Novacoin;
class NuBits extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x96,
            addressPrefix: 0x19
        }
    };
}
exports.NuBits = NuBits;
class NuShares extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x95,
            addressPrefix: 0x3f
        }
    };
}
exports.NuShares = NuShares;
class OKCash extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x03,
            addressPrefix: 0x37
        }
    };
}
exports.OKCash = OKCash;
class Omni extends ICryptocurrency {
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
exports.Omni = Omni;
class Onix extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xcb,
            addressPrefix: 0x4b
        }
    };
}
exports.Onix = Onix;
class Particl extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x6c,
            addressPrefix: 0x38
        }
    };
}
exports.Particl = Particl;
class Peercoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb7,
            addressPrefix: 0x37
        }
    };
}
exports.Peercoin = Peercoin;
class Pesobit extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb7,
            addressPrefix: 0x37
        }
    };
}
exports.Pesobit = Pesobit;
class Phore extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xd4,
            addressPrefix: 0x37
        }
    };
}
exports.Phore = Phore;
class Pinkcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x83,
            addressPrefix: 0x03
        }
    };
}
exports.Pinkcoin = Pinkcoin;
class Pivx extends ICryptocurrency {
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
exports.Pivx = Pivx;
class PoSWCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb7,
            addressPrefix: 0x37
        }
    };
}
exports.PoSWCoin = PoSWCoin;
class Potcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb7,
            addressPrefix: 0x37
        }
    };
}
exports.Potcoin = Potcoin;
class ProjectCoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x75,
            addressPrefix: 0x37
        }
    };
}
exports.ProjectCoin = ProjectCoin;
class Putincoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xb7,
            addressPrefix: 0x37
        }
    };
}
exports.Putincoin = Putincoin;
class Qtum extends ICryptocurrency {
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
exports.Qtum = Qtum;
class Rapids extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x2e,
            addressPrefix: 0x3d
        }
    };
}
exports.Rapids = Rapids;
class Ravencoin extends ICryptocurrency {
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
exports.Ravencoin = Ravencoin;
class Reddcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xbd,
            addressPrefix: 0x3d
        }
    };
}
exports.Reddcoin = Reddcoin;
class Ripple extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x00
        }
    };
    static ALPHABET = 'rpshnaf39wBUDNEGHJKLM4PQRST7VWXYZ2bcdeCg65jkm8oFqi1tuvAxyz';
}
exports.Ripple = Ripple;
class Ritocoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x8b,
            addressPrefix: 0x19
        }
    };
}
exports.Ritocoin = Ritocoin;
class RSK extends ICryptocurrency {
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
exports.RSK = RSK;
class Rubycoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xbc,
            addressPrefix: 0x3c
        }
    };
}
exports.Rubycoin = Rubycoin;
class Safecoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xbd,
            addressPrefix: 0x3d
        }
    };
}
exports.Safecoin = Safecoin;
class Saluscoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xbf,
            addressPrefix: 0x3f
        }
    };
}
exports.Saluscoin = Saluscoin;
class Scribe extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x6e,
            addressPrefix: 0x3c
        }
    };
}
exports.Scribe = Scribe;
class ShadowCash extends ICryptocurrency {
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
exports.ShadowCash = ShadowCash;
class Slimcoin extends ICryptocurrency {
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
exports.Slimcoin = Slimcoin;
class Smileycoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x05,
            addressPrefix: 0x19
        }
    };
}
exports.Smileycoin = Smileycoin;
class Solarcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x92,
            addressPrefix: 0x12
        }
    };
}
exports.Solarcoin = Solarcoin;
class Stash extends ICryptocurrency {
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
exports.Stash = Stash;
class Stratis extends ICryptocurrency {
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
exports.Stratis = Stratis;
class Sugarchain extends ICryptocurrency {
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
exports.Sugarchain = Sugarchain;
class Syscoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x3f
        }
    };
}
exports.Syscoin = Syscoin;
class ThoughtAI extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x7b,
            addressPrefix: 0x07
        }
    };
}
exports.ThoughtAI = ThoughtAI;
class TOACoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xc1,
            addressPrefix: 0x41
        }
    };
}
exports.TOACoin = TOACoin;
class TWINS extends ICryptocurrency {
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
exports.TWINS = TWINS;
class UltimateSecureCash extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xbf,
            addressPrefix: 0x44
        }
    };
}
exports.UltimateSecureCash = UltimateSecureCash;
class Unobtanium extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xe0,
            addressPrefix: 0x82
        }
    };
}
exports.Unobtanium = Unobtanium;
class Vcash extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xc7,
            addressPrefix: 0x47
        }
    };
}
exports.Vcash = Vcash;
class Verge extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x9e,
            addressPrefix: 0x1e
        }
    };
}
exports.Verge = Verge;
class Vertcoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x47
        }
    };
}
exports.Vertcoin = Vertcoin;
class Viacoin extends ICryptocurrency {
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
exports.Viacoin = Viacoin;
class Vivo extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xc6,
            addressPrefix: 0x46
        }
    };
}
exports.Vivo = Vivo;
class Voxels extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xc6,
            addressPrefix: 0x46
        }
    };
}
exports.Voxels = Voxels;
class VirtualCash extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xc7,
            addressPrefix: 0x47
        }
    };
}
exports.VirtualCash = VirtualCash;
class Wagerr extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xc7,
            addressPrefix: 0x49
        }
    };
}
exports.Wagerr = Wagerr;
class Whitecoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xc9,
            addressPrefix: 0x49
        }
    };
}
exports.Whitecoin = Whitecoin;
class Wincoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xc9,
            addressPrefix: 0x49
        }
    };
}
exports.Wincoin = Wincoin;
class XUEZ extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xd4,
            addressPrefix: 0x4b
        }
    };
}
exports.XUEZ = XUEZ;
class Ycash extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x1c28
        }
    };
}
exports.Ycash = Ycash;
class Zcash extends ICryptocurrency {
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
exports.Zcash = Zcash;
class ZClassic extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x1cb8
        }
    };
}
exports.ZClassic = ZClassic;
class Zetacoin extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0xe0,
            addressPrefix: 0x50
        }
    };
}
exports.Zetacoin = Zetacoin;
class ZooBC extends ICryptocurrency {
    static NETWORKS = {
        mainnet: {
            wifPrefix: 0x80,
            addressPrefix: 0x00
        }
    };
}
exports.ZooBC = ZooBC;
/** Every cryptocurrency above, by class name. */
exports.CRYPTOCURRENCIES = {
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