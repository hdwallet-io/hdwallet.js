"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.Secp256k1 = void 0;
const secp256k1_1 = require("@noble/curves/secp256k1");
const point_js_1 = require("./point.js");
const public_key_js_1 = require("./public-key.js");
const private_key_js_1 = require("./private-key.js");
/** The secp256k1 curve: its order and generator, and its point and key classes. */
class Secp256k1 {
    /** The order of the curve's group. */
    static ORDER = secp256k1_1.secp256k1.CURVE.n;
    /** The generator point. */
    static GENERATOR = new point_js_1.Point(secp256k1_1.secp256k1.Point.BASE);
    /** The point class. */
    static POINT = point_js_1.Point;
    /** The public key class. */
    static PUBLIC_KEY = public_key_js_1.PublicKey;
    /** The private key class. */
    static PRIVATE_KEY = private_key_js_1.PrivateKey;
}
exports.Secp256k1 = Secp256k1;
//# sourceMappingURL=secp256k1.js.map