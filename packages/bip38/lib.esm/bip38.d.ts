import { ICryptocurrency } from './cryptocurrencies.js';
import { WIFType, IntermediateCodeOptions, EncryptOptions, CreateNewEncryptedWIFOptions, CreateNewEncryptedWIFResult, ConfirmCodeOptions, ConfirmCodeResult, DecryptOptions, DecryptResult } from './interfaces.js';
/**
 * The shape of a cryptocurrency class of `@hdwallet/core`, read without depending on it.
 */
export interface HDWalletCryptocurrency {
    NAME: string;
    SUPPORT_BIP38?: boolean;
    NETWORKS: {
        getNetworks(): string[];
        getNetwork(network: string): {
            WIF_PREFIX?: number;
            PUBLIC_KEY_ADDRESS_PREFIX?: number;
        };
    };
    PARAMS?: {
        ALPHABET?: string;
    };
}
/**
 * BIP38: passphrase-protected private keys.
 *
 * Encrypts and decrypts Wallet Import Format (WIF) keys with a passphrase, and creates
 * EC-multiplied keys from an intermediate code, for any of the 150+ cryptocurrencies of
 * `@hdwallet/bip38/cryptocurrencies` (Bitcoin, Litecoin, Dogecoin, Bismuth, ...). The
 * cryptocurrency classes of `@hdwallet/core` that support BIP38 are accepted too.
 *
 * The passphrase step runs scrypt with N=16384, r=8, p=8 and takes about a second. The
 * methods that use it return a Promise and report progress; scrypt still runs on the
 * calling thread, so in a browser run them in a Web Worker to keep the page responsive.
 * The `*Sync` variants block until done.
 *
 * @example
 * const bip38 = new BIP38(Bitcoin, 'mainnet');
 * await bip38.encrypt('5KN7MzqK5wt2TP1fQCYyHBtDrXdJuXbUzm4A9rKAteGu3Qi5CVR', 'TestingOneTwoThree');
 * // '6PRVWUbkzzsbcVac2qwfssoUJAN1Xhrg6bNk8J7Nzm5H7kxEbn2Nh2ZoGg'
 */
export declare class BIP38 {
    readonly cryptocurrency: typeof ICryptocurrency | HDWalletCryptocurrency;
    readonly networks: string[];
    readonly network: string;
    readonly alphabet: string;
    private readonly prefixes;
    /**
     * @param cryptocurrency - A cryptocurrency class of `@hdwallet/bip38/cryptocurrencies`, e.g. `Bitcoin`,
     *   or of `@hdwallet/core/cryptocurrencies` that supports BIP38.
     * @param network - The network name. (default: `'mainnet'`)
     * @throws {CryptocurrencyError} If it is not a cryptocurrency class with networks, or does not support BIP38.
     * @throws {NetworkError} If the network is not one of the cryptocurrency's networks.
     */
    constructor(cryptocurrency: typeof ICryptocurrency | HDWalletCryptocurrency, network?: string);
    /**
     * Creates an intermediate code (`passphrase...`) that lets someone else create EC-multiplied
     * encrypted keys for this passphrase, without knowing it.
     *
     * @param passphrase - The passphrase.
     * @param options - Optional lot (100000-999999) and sequence (0-4095), owner salt (8 bytes,
     * or 4 with lot and sequence; random by default) and scrypt cost.
     * @returns The intermediate code.
     *
     * @example
     * await BIP38.intermediateCode('TestingOneTwoThree', { lot: 199999, sequence: 1, ownerSalt: '75ed1cdeb254cb38' });
     * // 'passphraseb7ruSN4At4Rb8hPTNcAVezfsjonvUs4Qo3xSp1fBFsFPvVGSbpP2WTJMhw3mVZ'
     */
    static intermediateCode(passphrase: string, options?: IntermediateCodeOptions): Promise<string>;
    /** Blocking variant of `BIP38.intermediateCode`. */
    static intermediateCodeSync(passphrase: string, options?: IntermediateCodeOptions): string;
    private static intermediateCodeStep;
    /**
     * Encrypts a WIF key with a passphrase (BIP38 without EC multiply).
     *
     * @param wif - The WIF key, compressed or uncompressed.
     * @param passphrase - The passphrase.
     * @param options - Optional network (defaults to the instance's) and scrypt cost.
     * @returns The encrypted WIF (`6P...`).
     * @throws {NetworkError} If the network is unknown.
     * @throws {WIFError} If the WIF is invalid for this cryptocurrency and network.
     *
     * @example
     * await new BIP38(Bitcoin).encrypt('L44B5gGEpqEDRS9vVPz7QT35jcBG2r3CZwSwQ4fCewXAhAhqGVpP', 'TestingOneTwoThree');
     * // '6PYNKZ1EAgYgmQfmNVamxyXVWHzK5s6DGhwP4J5o44cvXdoY7sRzhtpUeo'
     */
    encrypt(wif: string, passphrase: string, options?: EncryptOptions): Promise<string>;
    /** Blocking variant of `BIP38.encrypt`. */
    encryptSync(wif: string, passphrase: string, options?: EncryptOptions): string;
    private encryptStep;
    /**
     * Creates a new EC-multiplied encrypted WIF from an intermediate code, with its confirmation code.
     * Needs no passphrase, so it is fast and synchronous.
     *
     * @param intermediatePassphrase - The intermediate code (`passphrase...`) from `BIP38.intermediateCode`.
     * @param wifType - `'wif'` (uncompressed) or `'wif-compressed'`. (default: `'wif'`)
     * @param options - Optional 24-byte seed (random by default) and network.
     * @returns The encrypted WIF, confirmation code, public key, seed, public key type and address.
     * @throws {PassphraseError} If the intermediate code is invalid.
     * @throws {WIFError} If the WIF type is unknown.
     */
    createNewEncryptedWIF(intermediatePassphrase: string, wifType?: WIFType, options?: CreateNewEncryptedWIFOptions): CreateNewEncryptedWIFResult;
    /**
     * Checks a confirmation code against a passphrase, proving that an EC-multiplied key was made for it.
     *
     * @param passphrase - The passphrase.
     * @param confirmationCode - The confirmation code (`cfrm38...`).
     * @param options - Optional network, `detail: true` for the full result, and scrypt cost.
     * @returns The address, or the full result when `detail` is true.
     * @throws {PassphraseError} If the passphrase is wrong.
     */
    confirmCode(passphrase: string, confirmationCode: string, options: ConfirmCodeOptions & {
        detail: true;
    }): Promise<ConfirmCodeResult>;
    confirmCode(passphrase: string, confirmationCode: string, options?: ConfirmCodeOptions): Promise<string>;
    /** Blocking variant of `BIP38.confirmCode`. */
    confirmCodeSync(passphrase: string, confirmationCode: string, options: ConfirmCodeOptions & {
        detail: true;
    }): ConfirmCodeResult;
    confirmCodeSync(passphrase: string, confirmationCode: string, options?: ConfirmCodeOptions): string;
    private confirmCodeStep;
    /**
     * Decrypts an encrypted WIF (`6P...`), made with or without EC multiply.
     *
     * @param encryptedWIF - The encrypted WIF.
     * @param passphrase - The passphrase.
     * @param options - Optional network, `detail: true` for the full result, and scrypt cost.
     * @returns The WIF, or the full result when `detail` is true.
     * @throws {PassphraseError} If the passphrase is wrong.
     * @throws {WIFError} If the encrypted WIF has the wrong length.
     *
     * @example
     * await new BIP38(Bitcoin).decrypt('6PRVWUbkzzsbcVac2qwfssoUJAN1Xhrg6bNk8J7Nzm5H7kxEbn2Nh2ZoGg', 'TestingOneTwoThree');
     * // '5KN7MzqK5wt2TP1fQCYyHBtDrXdJuXbUzm4A9rKAteGu3Qi5CVR'
     */
    decrypt(encryptedWIF: string, passphrase: string, options: DecryptOptions & {
        detail: true;
    }): Promise<DecryptResult>;
    decrypt(encryptedWIF: string, passphrase: string, options?: DecryptOptions): Promise<string>;
    /** Blocking variant of `BIP38.decrypt`. */
    decryptSync(encryptedWIF: string, passphrase: string, options: DecryptOptions & {
        detail: true;
    }): DecryptResult;
    decryptSync(encryptedWIF: string, passphrase: string, options?: DecryptOptions): string;
    private decryptStep;
    private decrypted;
    private checkNetwork;
    private networkOf;
    private address;
    /** Decodes a WIF of this cryptocurrency and network, checking its checksum and prefix. */
    private decodeWIF;
    private encodeWIF;
}
//# sourceMappingURL=bip38.d.ts.map