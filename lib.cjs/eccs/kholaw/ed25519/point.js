"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.KholawEd25519Point = void 0;
const index_js_1 = require("../../slip10/index.js");
/**
 * @class KholawEd25519Point
 * @extends SLIP10Ed25519Point
 */
class KholawEd25519Point extends index_js_1.SLIP10Ed25519Point {
    /**
     * @returns {string} The curve name identifier.
     */
    getName() {
        return 'Kholaw-Ed25519';
    }
}
exports.KholawEd25519Point = KholawEd25519Point;
//# sourceMappingURL=point.js.map