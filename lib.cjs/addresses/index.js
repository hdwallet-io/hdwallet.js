"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.NearAddress = exports.AptosAddress = exports.SuiAddress = exports.TheOpenNetworkAddress = exports.TezosAddress = exports.StellarAddress = exports.SolanaAddress = exports.MultiversXAddress = exports.AlgorandAddress = exports.NeoAddress = exports.NanoAddress = exports.MoneroAddress = exports.CardanoAddress = exports.InternetComputerAddress = exports.InjectiveAddress = exports.ZilliqaAddress = exports.HarmonyAddress = exports.OKTChainAddress = exports.IconAddress = exports.ErgoAddress = exports.EOSAddress = exports.AvalancheAddress = exports.FilecoinAddress = exports.RippleAddress = exports.PolkadotAddress = exports.TronAddress = exports.XinFinAddress = exports.CosmosAddress = exports.EthereumAddress = exports.BitcoinCashAddress = exports.P2WSHInP2SHAddress = exports.P2WSHAddress = exports.P2WPKHInP2SHAddress = exports.P2WPKHAddress = exports.P2TRAddress = exports.P2SHAddress = exports.P2PKHAddress = exports.Address = exports.ADDRESSES = void 0;
const address_js_1 = require("./address.js");
Object.defineProperty(exports, "Address", { enumerable: true, get: function () { return address_js_1.Address; } });
const p2pkh_js_1 = require("./p2pkh.js");
Object.defineProperty(exports, "P2PKHAddress", { enumerable: true, get: function () { return p2pkh_js_1.P2PKHAddress; } });
const p2sh_js_1 = require("./p2sh.js");
Object.defineProperty(exports, "P2SHAddress", { enumerable: true, get: function () { return p2sh_js_1.P2SHAddress; } });
const p2tr_js_1 = require("./p2tr.js");
Object.defineProperty(exports, "P2TRAddress", { enumerable: true, get: function () { return p2tr_js_1.P2TRAddress; } });
const p2wpkh_js_1 = require("./p2wpkh.js");
Object.defineProperty(exports, "P2WPKHAddress", { enumerable: true, get: function () { return p2wpkh_js_1.P2WPKHAddress; } });
const p2wpkh_in_p2sh_js_1 = require("./p2wpkh-in-p2sh.js");
Object.defineProperty(exports, "P2WPKHInP2SHAddress", { enumerable: true, get: function () { return p2wpkh_in_p2sh_js_1.P2WPKHInP2SHAddress; } });
const p2wsh_js_1 = require("./p2wsh.js");
Object.defineProperty(exports, "P2WSHAddress", { enumerable: true, get: function () { return p2wsh_js_1.P2WSHAddress; } });
const p2wsh_in_p2sh_js_1 = require("./p2wsh-in-p2sh.js");
Object.defineProperty(exports, "P2WSHInP2SHAddress", { enumerable: true, get: function () { return p2wsh_in_p2sh_js_1.P2WSHInP2SHAddress; } });
const bitcoincash_js_1 = require("./bitcoincash.js");
Object.defineProperty(exports, "BitcoinCashAddress", { enumerable: true, get: function () { return bitcoincash_js_1.BitcoinCashAddress; } });
const ethereum_js_1 = require("./ethereum.js");
Object.defineProperty(exports, "EthereumAddress", { enumerable: true, get: function () { return ethereum_js_1.EthereumAddress; } });
const cosmos_js_1 = require("./cosmos.js");
Object.defineProperty(exports, "CosmosAddress", { enumerable: true, get: function () { return cosmos_js_1.CosmosAddress; } });
const xinfin_js_1 = require("./xinfin.js");
Object.defineProperty(exports, "XinFinAddress", { enumerable: true, get: function () { return xinfin_js_1.XinFinAddress; } });
const tron_js_1 = require("./tron.js");
Object.defineProperty(exports, "TronAddress", { enumerable: true, get: function () { return tron_js_1.TronAddress; } });
const exceptions_js_1 = require("../exceptions.js");
const polkadot_js_1 = require("./polkadot.js");
Object.defineProperty(exports, "PolkadotAddress", { enumerable: true, get: function () { return polkadot_js_1.PolkadotAddress; } });
const ripple_js_1 = require("./ripple.js");
Object.defineProperty(exports, "RippleAddress", { enumerable: true, get: function () { return ripple_js_1.RippleAddress; } });
const filecoin_js_1 = require("./filecoin.js");
Object.defineProperty(exports, "FilecoinAddress", { enumerable: true, get: function () { return filecoin_js_1.FilecoinAddress; } });
const avalanche_js_1 = require("./avalanche.js");
Object.defineProperty(exports, "AvalancheAddress", { enumerable: true, get: function () { return avalanche_js_1.AvalancheAddress; } });
const eos_js_1 = require("./eos.js");
Object.defineProperty(exports, "EOSAddress", { enumerable: true, get: function () { return eos_js_1.EOSAddress; } });
const ergo_js_1 = require("./ergo.js");
Object.defineProperty(exports, "ErgoAddress", { enumerable: true, get: function () { return ergo_js_1.ErgoAddress; } });
const icon_js_1 = require("./icon.js");
Object.defineProperty(exports, "IconAddress", { enumerable: true, get: function () { return icon_js_1.IconAddress; } });
const okt_chain_js_1 = require("./okt-chain.js");
Object.defineProperty(exports, "OKTChainAddress", { enumerable: true, get: function () { return okt_chain_js_1.OKTChainAddress; } });
const harmony_js_1 = require("./harmony.js");
Object.defineProperty(exports, "HarmonyAddress", { enumerable: true, get: function () { return harmony_js_1.HarmonyAddress; } });
const zilliqa_js_1 = require("./zilliqa.js");
Object.defineProperty(exports, "ZilliqaAddress", { enumerable: true, get: function () { return zilliqa_js_1.ZilliqaAddress; } });
const injective_js_1 = require("./injective.js");
Object.defineProperty(exports, "InjectiveAddress", { enumerable: true, get: function () { return injective_js_1.InjectiveAddress; } });
const internet_computer_js_1 = require("./internet-computer.js");
Object.defineProperty(exports, "InternetComputerAddress", { enumerable: true, get: function () { return internet_computer_js_1.InternetComputerAddress; } });
const cardano_js_1 = require("./cardano.js");
Object.defineProperty(exports, "CardanoAddress", { enumerable: true, get: function () { return cardano_js_1.CardanoAddress; } });
const monero_js_1 = require("./monero.js");
Object.defineProperty(exports, "MoneroAddress", { enumerable: true, get: function () { return monero_js_1.MoneroAddress; } });
const nano_js_1 = require("./nano.js");
Object.defineProperty(exports, "NanoAddress", { enumerable: true, get: function () { return nano_js_1.NanoAddress; } });
const neo_js_1 = require("./neo.js");
Object.defineProperty(exports, "NeoAddress", { enumerable: true, get: function () { return neo_js_1.NeoAddress; } });
const algorand_js_1 = require("./algorand.js");
Object.defineProperty(exports, "AlgorandAddress", { enumerable: true, get: function () { return algorand_js_1.AlgorandAddress; } });
const multiversx_js_1 = require("./multiversx.js");
Object.defineProperty(exports, "MultiversXAddress", { enumerable: true, get: function () { return multiversx_js_1.MultiversXAddress; } });
const solana_js_1 = require("./solana.js");
Object.defineProperty(exports, "SolanaAddress", { enumerable: true, get: function () { return solana_js_1.SolanaAddress; } });
const stellar_js_1 = require("./stellar.js");
Object.defineProperty(exports, "StellarAddress", { enumerable: true, get: function () { return stellar_js_1.StellarAddress; } });
const tezos_js_1 = require("./tezos.js");
Object.defineProperty(exports, "TezosAddress", { enumerable: true, get: function () { return tezos_js_1.TezosAddress; } });
const the_open_network_js_1 = require("./the-open-network.js");
Object.defineProperty(exports, "TheOpenNetworkAddress", { enumerable: true, get: function () { return the_open_network_js_1.TheOpenNetworkAddress; } });
const sui_js_1 = require("./sui.js");
Object.defineProperty(exports, "SuiAddress", { enumerable: true, get: function () { return sui_js_1.SuiAddress; } });
const aptos_js_1 = require("./aptos.js");
Object.defineProperty(exports, "AptosAddress", { enumerable: true, get: function () { return aptos_js_1.AptosAddress; } });
const near_js_1 = require("./near.js");
Object.defineProperty(exports, "NearAddress", { enumerable: true, get: function () { return near_js_1.NearAddress; } });
/**
 * Central registry of all supported blockchain address classes.
 * Provides utility methods to fetch names, classes, or check validity.
 */
class ADDRESSES {
    static dictionary = {
        [p2pkh_js_1.P2PKHAddress.getName()]: p2pkh_js_1.P2PKHAddress,
        [p2sh_js_1.P2SHAddress.getName()]: p2sh_js_1.P2SHAddress,
        [p2tr_js_1.P2TRAddress.getName()]: p2tr_js_1.P2TRAddress,
        [p2wpkh_js_1.P2WPKHAddress.getName()]: p2wpkh_js_1.P2WPKHAddress,
        [p2wpkh_in_p2sh_js_1.P2WPKHInP2SHAddress.getName()]: p2wpkh_in_p2sh_js_1.P2WPKHInP2SHAddress,
        [p2wsh_js_1.P2WSHAddress.getName()]: p2wsh_js_1.P2WSHAddress,
        [p2wsh_in_p2sh_js_1.P2WSHInP2SHAddress.getName()]: p2wsh_in_p2sh_js_1.P2WSHInP2SHAddress,
        [bitcoincash_js_1.BitcoinCashAddress.getName()]: bitcoincash_js_1.BitcoinCashAddress,
        [ethereum_js_1.EthereumAddress.getName()]: ethereum_js_1.EthereumAddress,
        [cosmos_js_1.CosmosAddress.getName()]: cosmos_js_1.CosmosAddress,
        [xinfin_js_1.XinFinAddress.getName()]: xinfin_js_1.XinFinAddress,
        [tron_js_1.TronAddress.getName()]: tron_js_1.TronAddress,
        [polkadot_js_1.PolkadotAddress.getName()]: polkadot_js_1.PolkadotAddress,
        [ripple_js_1.RippleAddress.getName()]: ripple_js_1.RippleAddress,
        [filecoin_js_1.FilecoinAddress.getName()]: filecoin_js_1.FilecoinAddress,
        [avalanche_js_1.AvalancheAddress.getName()]: avalanche_js_1.AvalancheAddress,
        [eos_js_1.EOSAddress.getName()]: eos_js_1.EOSAddress,
        [ergo_js_1.ErgoAddress.getName()]: ergo_js_1.ErgoAddress,
        [icon_js_1.IconAddress.getName()]: icon_js_1.IconAddress,
        [okt_chain_js_1.OKTChainAddress.getName()]: okt_chain_js_1.OKTChainAddress,
        [harmony_js_1.HarmonyAddress.getName()]: harmony_js_1.HarmonyAddress,
        [zilliqa_js_1.ZilliqaAddress.getName()]: zilliqa_js_1.ZilliqaAddress,
        [injective_js_1.InjectiveAddress.getName()]: injective_js_1.InjectiveAddress,
        [internet_computer_js_1.InternetComputerAddress.getName()]: internet_computer_js_1.InternetComputerAddress,
        [cardano_js_1.CardanoAddress.getName()]: cardano_js_1.CardanoAddress,
        [monero_js_1.MoneroAddress.getName()]: monero_js_1.MoneroAddress,
        [nano_js_1.NanoAddress.getName()]: nano_js_1.NanoAddress,
        [neo_js_1.NeoAddress.getName()]: neo_js_1.NeoAddress,
        [algorand_js_1.AlgorandAddress.getName()]: algorand_js_1.AlgorandAddress,
        [multiversx_js_1.MultiversXAddress.getName()]: multiversx_js_1.MultiversXAddress,
        [solana_js_1.SolanaAddress.getName()]: solana_js_1.SolanaAddress,
        [stellar_js_1.StellarAddress.getName()]: stellar_js_1.StellarAddress,
        [tezos_js_1.TezosAddress.getName()]: tezos_js_1.TezosAddress,
        [the_open_network_js_1.TheOpenNetworkAddress.getName()]: the_open_network_js_1.TheOpenNetworkAddress,
        [sui_js_1.SuiAddress.getName()]: sui_js_1.SuiAddress,
        [aptos_js_1.AptosAddress.getName()]: aptos_js_1.AptosAddress,
        [near_js_1.NearAddress.getName()]: near_js_1.NearAddress
    };
    /**
     * Returns an array of all supported address names.
     * @returns {string[]} List of address names.
     */
    static getNames() {
        return Object.keys(this.dictionary);
    }
    /**
     * Returns an array of all address classes.
     * @returns {Array<typeof Address>} List of address classes.
     */
    static getClasses() {
        return Object.values(this.dictionary);
    }
    /**
     * Fetches the address class corresponding to the given name.
     * @param {string} name - Name of the address.
     * @returns {typeof Address} The corresponding address class.
     * @throws {AddressError} If the name is not a valid address.
     */
    static getAddressClass(name) {
        if (!this.isAddress(name)) {
            throw new exceptions_js_1.AddressError('Invalid address name', { expected: this.getNames(), got: name });
        }
        return this.dictionary[name];
    }
    /**
     * Checks whether a given name corresponds to a supported address.
     * @param {string} name - Name to check.
     * @returns {boolean} True if the name is supported, false otherwise.
     */
    static isAddress(name) {
        return name in this.dictionary;
    }
}
exports.ADDRESSES = ADDRESSES;
//# sourceMappingURL=index.js.map