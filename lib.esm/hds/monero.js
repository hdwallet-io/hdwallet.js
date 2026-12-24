// SPDX-License-Identifier: MIT
import { Seed } from '../seeds/index.js';
import { Monero } from '../cryptocurrencies/index.js';
import { scalarReduce, intDecode } from '../libs/ed25519-utils.js';
import { keccak256 } from '../crypto.js';
import { SLIP10Ed25519MoneroECC, SLIP10Ed25519MoneroPrivateKey, SLIP10Ed25519MoneroPublicKey } from '../eccs/index.js';
import { getBytes, bytesToString, integerToBytes, bytesToInteger, ensureTypeMatch, concatBytes, toBuffer } from '../utils.js';
import { MoneroDerivation } from '../derivations/index.js';
import { DerivationError, AddressError, NetworkError, PrivateKeyError, PublicKeyError, SeedError } from '../exceptions.js';
import { Network } from '../cryptocurrencies/cryptocurrency.js';
import { MoneroAddress } from '../addresses/index.js';
import { HD } from './hd.js';
/**
 * Implements hierarchical deterministic (HD) wallet logic for Monero.
 * Supports primary, integrated, and subaddresses according to Monero's key derivation rules.
 * Provides methods to initialize from seed, private key, derivation, or watch-only mode.
 *
 */
export class MoneroHD extends HD {
    network;
    seed;
    privateKeyRaw;
    paymentID;
    spendPrivateKey;
    viewPrivateKey;
    spendPublicKey;
    viewPublicKey;
    /**
     * Creates a new MoneroHD instance.
     * @param options HD wallet configuration options
     * @param options.network Monero network (mainnet/testnet/stagenet)
     * @param options.paymentID Optional payment ID for integrated addresses
     * @param options.minor Derivation minor index (default: 1)
     * @param options.major Derivation major index (default: 0)
     * @throws {NetworkError} If network is invalid
     */
    constructor(options = {
        minor: 1, major: 0
    }) {
        super({ ecc: SLIP10Ed25519MoneroECC, ...options });
        // Mainnet by default, like python-hdwallet
        const networkOption = options.network ?? Monero.NETWORKS.MAINNET;
        const network = ensureTypeMatch(networkOption, Network, { otherTypes: ['string'] });
        const networkType = network.isValid ? network.value.NAME : networkOption;
        if (!Monero.NETWORKS.isNetwork(networkType)) {
            throw new NetworkError(`Wrong Monero network`, {
                expected: Monero.NETWORKS.getNetworks(), got: networkOption
            });
        }
        this.paymentID = options.paymentID;
        this.network = Monero.NETWORKS.getNetwork(networkType);
        this.derivation = new MoneroDerivation({
            minor: options.minor ?? 1,
            major: options.major ?? 0
        });
    }
    /**
     * Returns the name of this HD implementation.
     * @returns {string} 'Monero'
     */
    static getName() {
        return 'Monero';
    }
    /**
     * Initializes wallet from a seed.
     * Automatically derives spend and view keys.
     * @param seed Seed as Uint8Array, string, or Seed instance
     * @returns {this} Current MoneroHD instance
     * @throws {SeedError} If seed is invalid
     */
    fromSeed(seed) {
        try {
            this.seed = getBytes(seed instanceof Seed ? seed.getSeed() : seed);
            const spendPrivateKey = this.seed.length === SLIP10Ed25519MoneroPrivateKey.getLength()
                ? this.seed : keccak256(this.seed);
            return this.fromSpendPrivateKey(scalarReduce(spendPrivateKey));
        }
        catch {
            throw new SeedError('Invalid seed data');
        }
    }
    /**
     * Initializes wallet from a raw private key.
     * @param privateKey Private key string
     * @returns {this} Current MoneroHD instance
     * @throws {PrivateKeyError} If private key is invalid
     */
    fromPrivateKey(privateKey) {
        try {
            this.privateKeyRaw = getBytes(privateKey);
            return this.fromSpendPrivateKey(scalarReduce(keccak256(this.privateKeyRaw)));
        }
        catch {
            throw new PrivateKeyError('Invalid private key data');
        }
    }
    /**
     * Sets the derivation path.
     * @param derivation MoneroDerivation instance
     * @returns {this} Current MoneroHD instance
     * @throws {DerivationError} If derivation is invalid
     */
    fromDerivation(derivation) {
        this.derivation = ensureTypeMatch(derivation, MoneroDerivation, { errorClass: DerivationError });
        return this;
    }
    /**
     * Updates derivation path, cleaning previous derivation state.
     * @param derivation MoneroDerivation instance
     * @returns {this} Current MoneroHD instance
     */
    updateDerivation(derivation) {
        this.cleanDerivation();
        return this.fromDerivation(derivation);
    }
    /**
     * Resets derivation state to initial.
     * @returns {this} Current MoneroHD instance
     */
    cleanDerivation() {
        this.derivation.clean();
        return this.fromDerivation(this.derivation);
    }
    /**
     * Initializes HD wallet from a spend private key.
     * Automatically derives the corresponding view key.
     * @param spendPrivateKey Spend private key as string or Uint8Array
     * @returns {this} Current MoneroHD instance
     */
    fromSpendPrivateKey(spendPrivateKey) {
        const spendKey = SLIP10Ed25519MoneroPrivateKey.fromBytes(getBytes(spendPrivateKey));
        const viewKey = SLIP10Ed25519MoneroPrivateKey.fromBytes(scalarReduce(keccak256(spendKey.getRaw())));
        this.spendPrivateKey = spendKey;
        this.viewPrivateKey = viewKey;
        this.spendPublicKey = spendKey.getPublicKey();
        this.viewPublicKey = viewKey.getPublicKey();
        return this;
    }
    /**
     * Initializes wallet in watch-only mode.
     * Only view private key and spend public key are required.
     * @param viewPrivateKey View private key string
     * @param spendPublicKey Spend public key string
     * @returns {this} Current MoneroHD instance
     * @throws {PrivateKeyError|PublicKeyError} If keys are invalid
     */
    fromWatchOnly(viewPrivateKey, spendPublicKey) {
        let viewKey;
        let spendKey;
        try {
            viewKey = SLIP10Ed25519MoneroPrivateKey.fromBytes(getBytes(viewPrivateKey));
        }
        catch {
            throw new PrivateKeyError('Invalid view private key data');
        }
        try {
            spendKey = SLIP10Ed25519MoneroPublicKey.fromBytes(getBytes(spendPublicKey));
        }
        catch {
            throw new PublicKeyError('Invalid spend public key data');
        }
        this.spendPrivateKey = null;
        this.viewPrivateKey = viewKey;
        this.spendPublicKey = spendKey;
        this.viewPublicKey = viewKey.getPublicKey();
        return this;
    }
    /**
     * Derives subaddress public keys at given minor and major indices.
     * @param minorIndex Minor index
     * @param majorIndex Major index
     * @returns {[PublicKey, PublicKey]} Tuple of [subaddress spend key, subaddress view key]
     * @throws {DerivationError} If indices are invalid
     */
    drive(minorIndex, majorIndex) {
        const max = 2 ** 32 - 1;
        if (minorIndex < 0 || minorIndex > max) {
            throw new DerivationError(`Invalid minor index range`, {
                expected: `0-${max}`, got: minorIndex
            });
        }
        if (majorIndex < 0 || majorIndex > max) {
            throw new DerivationError(`Invalid major index range`, {
                expected: `0-${max}`, got: majorIndex
            });
        }
        if (minorIndex === 0 && majorIndex === 0) {
            return [this.spendPublicKey, this.viewPublicKey];
        }
        const m = intDecode(scalarReduce(keccak256(concatBytes(toBuffer('SubAddr\x00', 'utf8'), this.viewPrivateKey.getRaw(), integerToBytes(majorIndex, 4, 'little'), integerToBytes(minorIndex, 4, 'little')))));
        const subAddressSpendPoint = this.spendPublicKey.getPoint().add(SLIP10Ed25519MoneroECC.GENERATOR.multiply(m));
        const subAddressViewPoint = subAddressSpendPoint.multiply(bytesToInteger(this.viewPrivateKey.getRaw(), true));
        return [
            SLIP10Ed25519MoneroPublicKey.fromPoint(subAddressSpendPoint),
            SLIP10Ed25519MoneroPublicKey.fromPoint(subAddressViewPoint)
        ];
    }
    /**
     * Returns the raw seed as string.
     * @returns {string|null} Seed string or null if not set
     */
    getSeed() {
        return this.seed ? bytesToString(this.seed) : null;
    }
    /**
     * Returns the raw private key as string.
     * @returns {string|null} Private key string or null if not set
     */
    getPrivateKey() {
        return this.privateKeyRaw ? bytesToString(this.privateKeyRaw) : null;
    }
    /**
     * Returns spend private key as string.
     * @returns {string|null} Spend private key string
     */
    getSpendPrivateKey() {
        return this.spendPrivateKey ? bytesToString(this.spendPrivateKey.getRaw()) : null;
    }
    /**
     * Returns view private key as string.
     * @returns {string} View private key string
     */
    getViewPrivateKey() {
        return bytesToString(this.viewPrivateKey.getRaw());
    }
    /**
     * Returns spend public key as string.
     * @returns {string} Spend public key string
     */
    getSpendPublicKey() {
        return bytesToString(this.spendPublicKey.getRawCompressed());
    }
    /**
     * Returns view public key as string.
     * @returns {string} View public key string
     */
    getViewPublicKey() {
        return bytesToString(this.viewPublicKey.getRawCompressed());
    }
    /**
     * Generates the primary Monero address.
     * @returns {string} Encoded primary address
     */
    getPrimaryAddress() {
        return MoneroAddress.encode({
            spendPublicKey: this.spendPublicKey,
            viewPublicKey: this.viewPublicKey
        }, {
            network: this.network.NAME,
            addressType: Monero.ADDRESS_TYPES.STANDARD
        });
    }
    /**
     * Generates an integrated Monero address with optional payment ID.
     * @param paymentID Optional payment ID
     * @returns {string|null} Encoded integrated address or null if no payment ID
     */
    getIntegratedAddress(paymentID) {
        if (!paymentID && !this.paymentID)
            return null;
        return MoneroAddress.encode({
            spendPublicKey: this.spendPublicKey,
            viewPublicKey: this.viewPublicKey
        }, {
            network: this.network.NAME,
            addressType: Monero.ADDRESS_TYPES.INTEGRATED,
            paymentID: paymentID ?? this.paymentID
        });
    }
    /**
     * Generates a subaddress for given minor and major indices.
     * Defaults to current derivation indices.
     * @param minor Minor index
     * @param major Major index
     * @returns {string} Encoded subaddress
     */
    getSubAddress(minor, major) {
        if (minor === undefined && major === undefined) {
            minor = this.derivation.getMinor();
            major = this.derivation.getMajor();
        }
        else if (minor === undefined || major === undefined) {
            throw new DerivationError('Both minor and major indexes are required');
        }
        if (minor === 0 && major === 0) {
            return this.getPrimaryAddress();
        }
        const [spendPublicKey, viewPublicKey] = this.drive(minor, major);
        return MoneroAddress.encode({
            spendPublicKey: spendPublicKey,
            viewPublicKey: viewPublicKey
        }, {
            network: this.network.NAME,
            addressType: Monero.ADDRESS_TYPES.SUB_ADDRESS
        });
    }
    /**
     * Generates a Monero address of the specified type.
     * Supports standard, integrated, and subaddress types.
     * @param options Address generation options
     * @param options.addressType Type of address (STANDARD, INTEGRATED, SUB_ADDRESS)
     * @param options.paymentID Payment ID for integrated addresses
     * @param options.minor Minor index for subaddresses
     * @param options.major Major index for subaddresses
     * @returns {string|null} Encoded Monero address
     * @throws {AddressError} If address type is invalid
     */
    getAddress(options = {
        addressType: Monero.ADDRESS_TYPES.STANDARD
    }) {
        if (options.addressType === Monero.ADDRESS_TYPES.STANDARD) {
            return this.getPrimaryAddress();
        }
        else if (options.addressType === Monero.ADDRESS_TYPES.INTEGRATED) {
            return this.getIntegratedAddress(options.paymentID);
        }
        else if (options.addressType === Monero.ADDRESS_TYPES.SUB_ADDRESS) {
            return this.getSubAddress(options.minor ?? this.derivation.getMinor(), options.major ?? this.derivation.getMajor());
        }
        throw new AddressError(`Invalid ${this.getName()} address type`, {
            expected: Monero.ADDRESS_TYPES.getAddressTypes(),
            got: options.addressType
        });
    }
}
//# sourceMappingURL=monero.js.map