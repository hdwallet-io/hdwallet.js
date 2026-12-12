"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.HarmonyAddress = void 0;
const okt_chain_js_1 = require("./okt-chain.js");
const index_js_1 = require("../cryptocurrencies/index.js");
/**
 * Class representing Harmony blockchain addresses.
 * Inherits encoding/decoding logic from OKTChainAddress.
 * Supports the Harmony mainnet HRP (human-readable part) for Bech32 addresses.
 */
class HarmonyAddress extends okt_chain_js_1.OKTChainAddress {
    static hrp = index_js_1.Harmony.NETWORKS.MAINNET.HRP;
    /**
     * Returns the name of the address implementation.
     * @returns {string} 'Harmony'
     */
    static getName() {
        return 'Harmony';
    }
}
exports.HarmonyAddress = HarmonyAddress;
//# sourceMappingURL=harmony.js.map