export interface ErrorOptions {
    expected?: any;
    got?: any;
    detail?: string;
}
/** Base class of every error thrown by @hdwallet/bip38. */
export declare class BIP38Error extends Error {
    constructor(message: string, options?: ErrorOptions);
}
/** A cryptocurrency class that is not valid, or does not support BIP38. */
export declare class CryptocurrencyError extends BIP38Error {
}
/** A network the cryptocurrency does not have. */
export declare class NetworkError extends BIP38Error {
}
/** A secp256k1 key or point that is not valid. */
export declare class Secp256k1Error extends BIP38Error {
}
/** A Wallet Import Format (WIF) key, encrypted WIF or WIF type that is not valid. */
export declare class WIFError extends BIP38Error {
}
/** A wrong passphrase, or an intermediate code (passphrase...) that is not valid. */
export declare class PassphraseError extends BIP38Error {
}
//# sourceMappingURL=exceptions.d.ts.map