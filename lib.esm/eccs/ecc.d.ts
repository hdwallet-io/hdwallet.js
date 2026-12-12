import { Point as _Point } from './point.js';
import { PublicKey as _PublicKey } from './public-key.js';
import { PrivateKey as _PrivateKey } from './private-key.js';
export declare class EllipticCurveCryptography {
    static NAME: string;
    static ORDER: bigint;
    static GENERATOR: _Point;
    static POINT: typeof _Point;
    static PUBLIC_KEY: typeof _PublicKey;
    static PRIVATE_KEY: typeof _PrivateKey;
}
export { _Point as Point, _PublicKey as PublicKey, _PrivateKey as PrivateKey, };
//# sourceMappingURL=ecc.d.ts.map