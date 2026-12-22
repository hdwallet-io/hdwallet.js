// SPDX-License-Identifier: MIT
import { Address } from './address.js';
import { P2PKHAddress } from './p2pkh.js';
import { P2SHAddress } from './p2sh.js';
import { P2TRAddress } from './p2tr.js';
import { P2WPKHAddress } from './p2wpkh.js';
import { P2WPKHInP2SHAddress } from './p2wpkh-in-p2sh.js';
import { P2WSHAddress } from './p2wsh.js';
import { P2WSHInP2SHAddress } from './p2wsh-in-p2sh.js';
import { BitcoinCashAddress } from './bitcoincash.js';
import { EthereumAddress } from './ethereum.js';
import { CosmosAddress } from './cosmos.js';
import { XinFinAddress } from './xinfin.js';
import { TronAddress } from './tron.js';
import { AddressError } from '../exceptions.js';
import { PolkadotAddress } from './polkadot.js';
import { RippleAddress } from './ripple.js';
import { FilecoinAddress } from './filecoin.js';
import { AvalancheAddress } from './avalanche.js';
import { EOSAddress } from './eos.js';
import { ErgoAddress } from './ergo.js';
import { IconAddress } from './icon.js';
import { OKTChainAddress } from './okt-chain.js';
import { HarmonyAddress } from './harmony.js';
import { ZilliqaAddress } from './zilliqa.js';
import { InjectiveAddress } from './injective.js';
import { InternetComputerAddress } from './internet-computer.js';
import { CardanoAddress } from './cardano.js';
import { MoneroAddress } from './monero.js';
import { NanoAddress } from './nano.js';
import { NeoAddress } from './neo.js';
import { AlgorandAddress } from './algorand.js';
import { MultiversXAddress } from './multiversx.js';
import { SolanaAddress } from './solana.js';
import { StellarAddress } from './stellar.js';
import { TezosAddress } from './tezos.js';
import { TheOpenNetworkAddress } from './the-open-network.js';
import { SuiAddress } from './sui.js';
import { AptosAddress } from './aptos.js';
import { NearAddress } from './near.js';
/**
 * Central registry of all supported blockchain address classes.
 * Provides utility methods to fetch names, classes, or check validity.
 */
export class ADDRESSES {
    static dictionary = {
        [P2PKHAddress.getName()]: P2PKHAddress,
        [P2SHAddress.getName()]: P2SHAddress,
        [P2TRAddress.getName()]: P2TRAddress,
        [P2WPKHAddress.getName()]: P2WPKHAddress,
        [P2WPKHInP2SHAddress.getName()]: P2WPKHInP2SHAddress,
        [P2WSHAddress.getName()]: P2WSHAddress,
        [P2WSHInP2SHAddress.getName()]: P2WSHInP2SHAddress,
        [BitcoinCashAddress.getName()]: BitcoinCashAddress,
        [EthereumAddress.getName()]: EthereumAddress,
        [CosmosAddress.getName()]: CosmosAddress,
        [XinFinAddress.getName()]: XinFinAddress,
        [TronAddress.getName()]: TronAddress,
        [PolkadotAddress.getName()]: PolkadotAddress,
        [RippleAddress.getName()]: RippleAddress,
        [FilecoinAddress.getName()]: FilecoinAddress,
        [AvalancheAddress.getName()]: AvalancheAddress,
        [EOSAddress.getName()]: EOSAddress,
        [ErgoAddress.getName()]: ErgoAddress,
        [IconAddress.getName()]: IconAddress,
        [OKTChainAddress.getName()]: OKTChainAddress,
        [HarmonyAddress.getName()]: HarmonyAddress,
        [ZilliqaAddress.getName()]: ZilliqaAddress,
        [InjectiveAddress.getName()]: InjectiveAddress,
        [InternetComputerAddress.getName()]: InternetComputerAddress,
        [CardanoAddress.getName()]: CardanoAddress,
        [MoneroAddress.getName()]: MoneroAddress,
        [NanoAddress.getName()]: NanoAddress,
        [NeoAddress.getName()]: NeoAddress,
        [AlgorandAddress.getName()]: AlgorandAddress,
        [MultiversXAddress.getName()]: MultiversXAddress,
        [SolanaAddress.getName()]: SolanaAddress,
        [StellarAddress.getName()]: StellarAddress,
        [TezosAddress.getName()]: TezosAddress,
        [TheOpenNetworkAddress.getName()]: TheOpenNetworkAddress,
        [SuiAddress.getName()]: SuiAddress,
        [AptosAddress.getName()]: AptosAddress,
        [NearAddress.getName()]: NearAddress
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
            throw new AddressError('Invalid address name', { expected: this.getNames(), got: name });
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
export { Address, P2PKHAddress, P2SHAddress, P2TRAddress, P2WPKHAddress, P2WPKHInP2SHAddress, P2WSHAddress, P2WSHInP2SHAddress, BitcoinCashAddress, EthereumAddress, CosmosAddress, XinFinAddress, TronAddress, PolkadotAddress, RippleAddress, FilecoinAddress, AvalancheAddress, EOSAddress, ErgoAddress, IconAddress, OKTChainAddress, HarmonyAddress, ZilliqaAddress, InjectiveAddress, InternetComputerAddress, CardanoAddress, MoneroAddress, NanoAddress, NeoAddress, AlgorandAddress, MultiversXAddress, SolanaAddress, StellarAddress, TezosAddress, TheOpenNetworkAddress, SuiAddress, AptosAddress, NearAddress };
//# sourceMappingURL=index.js.map