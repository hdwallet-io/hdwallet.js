"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.MoneroHD = void 0;
const index_js_1 = require("../seeds/index.js");
const index_js_2 = require("../cryptocurrencies/index.js");
const ed25519_utils_js_1 = require("../libs/ed25519-utils.js");
const crypto_js_1 = require("../crypto.js");
const index_js_3 = require("../eccs/index.js");
const utils_js_1 = require("../utils.js");
const index_js_4 = require("../derivations/index.js");
const exceptions_js_1 = require("../exceptions.js");
const cryptocurrency_js_1 = require("../cryptocurrencies/cryptocurrency.js");
const index_js_5 = require("../addresses/index.js");
const hd_js_1 = require("./hd.js");
/**
 * Implements hierarchical deterministic (HD) wallet logic for Monero.
 * Supports primary, integrated, and subaddresses according to Monero's key derivation rules.
 * Provides methods to initialize from seed, private key, derivation, or watch-only mode.
 *
 */
class MoneroHD extends hd_js_1.HD {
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
        super({ ecc: index_js_3.SLIP10Ed25519MoneroECC, ...options });
        // Mainnet by default, like python-hdwallet
        const networkOption = options.network ?? index_js_2.Monero.NETWORKS.MAINNET;
        const network = (0, utils_js_1.ensureTypeMatch)(networkOption, cryptocurrency_js_1.Network, { otherTypes: ['string'] });
        const networkType = network.isValid ? network.value.NAME : networkOption;
        if (!index_js_2.Monero.NETWORKS.isNetwork(networkType)) {
            throw new exceptions_js_1.NetworkError(`Wrong Monero network`, {
                expected: index_js_2.Monero.NETWORKS.getNetworks(), got: networkOption
            });
        }
        this.paymentID = options.paymentID;
        this.network = index_js_2.Monero.NETWORKS.getNetwork(networkType);
        this.derivation = new index_js_4.MoneroDerivation({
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
            this.seed = (0, utils_js_1.getBytes)(seed instanceof index_js_1.Seed ? seed.getSeed() : seed);
            const spendPrivateKey = this.seed.length === index_js_3.SLIP10Ed25519MoneroPrivateKey.getLength()
                ? this.seed : (0, crypto_js_1.keccak256)(this.seed);
            return this.fromSpendPrivateKey((0, ed25519_utils_js_1.scalarReduce)(spendPrivateKey));
        }
        catch {
            throw new exceptions_js_1.SeedError('Invalid seed data');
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
            this.privateKeyRaw = (0, utils_js_1.getBytes)(privateKey);
            return this.fromSpendPrivateKey((0, ed25519_utils_js_1.scalarReduce)((0, crypto_js_1.keccak256)(this.privateKeyRaw)));
        }
        catch {
            throw new exceptions_js_1.PrivateKeyError('Invalid private key data');
        }
    }
    /**
     * Sets the derivation path.
     * @param derivation MoneroDerivation instance
     * @returns {this} Current MoneroHD instance
     * @throws {DerivationError} If derivation is invalid
     */
    fromDerivation(derivation) {
        this.derivation = (0, utils_js_1.ensureTypeMatch)(derivation, index_js_4.MoneroDerivation, { errorClass: exceptions_js_1.DerivationError });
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
        const spendKey = index_js_3.SLIP10Ed25519MoneroPrivateKey.fromBytes((0, utils_js_1.getBytes)(spendPrivateKey));
        const viewKey = index_js_3.SLIP10Ed25519MoneroPrivateKey.fromBytes((0, ed25519_utils_js_1.scalarReduce)((0, crypto_js_1.keccak256)(spendKey.getRaw())));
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
            viewKey = index_js_3.SLIP10Ed25519MoneroPrivateKey.fromBytes((0, utils_js_1.getBytes)(viewPrivateKey));
        }
        catch {
            throw new exceptions_js_1.PrivateKeyError('Invalid view private key data');
        }
        try {
            spendKey = index_js_3.SLIP10Ed25519MoneroPublicKey.fromBytes((0, utils_js_1.getBytes)(spendPublicKey));
        }
        catch {
            throw new exceptions_js_1.PublicKeyError('Invalid spend public key data');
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
            throw new exceptions_js_1.DerivationError(`Invalid minor index range`, {
                expected: `0-${max}`, got: minorIndex
            });
        }
        if (majorIndex < 0 || majorIndex > max) {
            throw new exceptions_js_1.DerivationError(`Invalid major index range`, {
                expected: `0-${max}`, got: majorIndex
            });
        }
        if (minorIndex === 0 && majorIndex === 0) {
            return [this.spendPublicKey, this.viewPublicKey];
        }
        const m = (0, ed25519_utils_js_1.intDecode)((0, ed25519_utils_js_1.scalarReduce)((0, crypto_js_1.keccak256)((0, utils_js_1.concatBytes)((0, utils_js_1.toBuffer)('SubAddr\x00', 'utf8'), this.viewPrivateKey.getRaw(), (0, utils_js_1.integerToBytes)(majorIndex, 4, 'little'), (0, utils_js_1.integerToBytes)(minorIndex, 4, 'little')))));
        const subAddressSpendPoint = this.spendPublicKey.getPoint().add(index_js_3.SLIP10Ed25519MoneroECC.GENERATOR.multiply(m));
        const subAddressViewPoint = subAddressSpendPoint.multiply((0, utils_js_1.bytesToInteger)(this.viewPrivateKey.getRaw(), true));
        return [
            index_js_3.SLIP10Ed25519MoneroPublicKey.fromPoint(subAddressSpendPoint),
            index_js_3.SLIP10Ed25519MoneroPublicKey.fromPoint(subAddressViewPoint)
        ];
    }
    /**
     * Returns the raw seed as string.
     * @returns {string|null} Seed string or null if not set
     */
    getSeed() {
        return this.seed ? (0, utils_js_1.bytesToString)(this.seed) : null;
    }
    /**
     * Returns the raw private key as string.
     * @returns {string|null} Private key string or null if not set
     */
    getPrivateKey() {
        return this.privateKeyRaw ? (0, utils_js_1.bytesToString)(this.privateKeyRaw) : null;
    }
    /**
     * Returns spend private key as string.
     * @returns {string|null} Spend private key string
     */
    getSpendPrivateKey() {
        return this.spendPrivateKey ? (0, utils_js_1.bytesToString)(this.spendPrivateKey.getRaw()) : null;
    }
    /**
     * Returns view private key as string.
     * @returns {string} View private key string
     */
    getViewPrivateKey() {
        return (0, utils_js_1.bytesToString)(this.viewPrivateKey.getRaw());
    }
    /**
     * Returns spend public key as string.
     * @returns {string} Spend public key string
     */
    getSpendPublicKey() {
        return (0, utils_js_1.bytesToString)(this.spendPublicKey.getRawCompressed());
    }
    /**
     * Returns view public key as string.
     * @returns {string} View public key string
     */
    getViewPublicKey() {
        return (0, utils_js_1.bytesToString)(this.viewPublicKey.getRawCompressed());
    }
    /**
     * Generates the primary Monero address.
     * @returns {string} Encoded primary address
     */
    getPrimaryAddress() {
        return index_js_5.MoneroAddress.encode({
            spendPublicKey: this.spendPublicKey,
            viewPublicKey: this.viewPublicKey
        }, {
            network: this.network.NAME,
            addressType: index_js_2.Monero.ADDRESS_TYPES.STANDARD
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
        return index_js_5.MoneroAddress.encode({
            spendPublicKey: this.spendPublicKey,
            viewPublicKey: this.viewPublicKey
        }, {
            network: this.network.NAME,
            addressType: index_js_2.Monero.ADDRESS_TYPES.INTEGRATED,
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
            throw new exceptions_js_1.DerivationError('Both minor and major indexes are required');
        }
        if (minor === 0 && major === 0) {
            return this.getPrimaryAddress();
        }
        const [spendPublicKey, viewPublicKey] = this.drive(minor, major);
        return index_js_5.MoneroAddress.encode({
            spendPublicKey: spendPublicKey,
            viewPublicKey: viewPublicKey
        }, {
            network: this.network.NAME,
            addressType: index_js_2.Monero.ADDRESS_TYPES.SUB_ADDRESS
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
        addressType: index_js_2.Monero.ADDRESS_TYPES.STANDARD
    }) {
        if (options.addressType === index_js_2.Monero.ADDRESS_TYPES.STANDARD) {
            return this.getPrimaryAddress();
        }
        else if (options.addressType === index_js_2.Monero.ADDRESS_TYPES.INTEGRATED) {
            return this.getIntegratedAddress(options.paymentID);
        }
        else if (options.addressType === index_js_2.Monero.ADDRESS_TYPES.SUB_ADDRESS) {
            return this.getSubAddress(options.minor ?? this.derivation.getMinor(), options.major ?? this.derivation.getMajor());
        }
        throw new exceptions_js_1.AddressError(`Invalid ${this.getName()} address type`, {
            expected: index_js_2.Monero.ADDRESS_TYPES.getAddressTypes(),
            got: options.addressType
        });
    }
}
exports.MoneroHD = MoneroHD;
//# sourceMappingURL=monero.js.map