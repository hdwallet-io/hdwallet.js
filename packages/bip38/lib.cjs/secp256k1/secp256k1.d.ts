import { Point } from './point.js';
import { PublicKey } from './public-key.js';
import { PrivateKey } from './private-key.js';
/** The secp256k1 curve: its order and generator, and its point and key classes. */
export declare class Secp256k1 {
    /** The order of the curve's group. */
    static ORDER: bigint;
    /** The generator point. */
    static GENERATOR: Point;
    /** The point class. */
    static POINT: typeof Point;
    /** The public key class. */
    static PUBLIC_KEY: typeof PublicKey;
    /** The private key class. */
    static PRIVATE_KEY: typeof PrivateKey;
}
//# sourceMappingURL=secp256k1.d.ts.map