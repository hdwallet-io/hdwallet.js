export interface ErrorOptions {
    expected?: any;
    got?: any;
    detail?: string;
}
/** Base class of every error thrown by @hdwallet/bip38. */
export declare class BIP38Error extends Error {
    constructor(message: string, options?: ErrorOptions);
}
export declare class CryptocurrencyError extends BIP38Error {
}
export declare class NetworkError extends BIP38Error {
}
export declare class Secp256k1Error extends BIP38Error {
}
export declare class WIFError extends BIP38Error {
}
export declare class PassphraseError extends BIP38Error {
}
//# sourceMappingURL=exceptions.d.ts.map