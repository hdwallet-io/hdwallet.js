"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.BIP32HD = void 0;
const hd_js_1 = require("./hd.js");
const index_js_1 = require("../cryptocurrencies/index.js");
const index_js_2 = require("../derivations/index.js");
const index_js_3 = require("../eccs/index.js");
const index_js_4 = require("../seeds/index.js");
const index_js_5 = require("../addresses/index.js");
const consts_js_1 = require("../consts.js");
const crypto_js_1 = require("../crypto.js");
const wif_js_1 = require("../wif.js");
const keys_js_1 = require("../keys.js");
const utils_js_1 = require("../utils.js");
const exceptions_js_1 = require("../exceptions.js");
const base58_js_1 = require("../libs/base58.js");
/**
 * Implements the BIP32 hierarchical deterministic (HD) wallet standard.
 * Provides methods for key derivation, serialization, address generation, and working
 * with extended keys (xprv/xpub) and WIF format.
 *
 */
class BIP32HD extends hd_js_1.HD {
    seed;
    rootPrivateKey;
    rootChainCode;
    rootPublicKey;
    privateKey;
    chainCode;
    publicKey;
    publicKeyType = consts_js_1.PUBLIC_KEY_TYPES.COMPRESSED;
    wifType = consts_js_1.WIF_TYPES.WIF_COMPRESSED;
    wifPrefix;
    fingerprint;
    parentFingerprint;
    rootParentFingerprint = (0, utils_js_1.integerToBytes)(0x00, 4);
    strict;
    rootDepth = 0;
    rootIndex = 0;
    depth = 0;
    index = 0;
    /**
     * Create a new BIP32HD instance with optional configuration.
     * @param options Configuration options for HD wallet
     */
    constructor(options = {
        publicKeyType: consts_js_1.PUBLIC_KEY_TYPES.COMPRESSED
    }) {
        super(options);
        this.publicKeyType = options.publicKeyType ?? consts_js_1.PUBLIC_KEY_TYPES.COMPRESSED;
        if (this.publicKeyType === consts_js_1.PUBLIC_KEY_TYPES.UNCOMPRESSED) {
            this.wifType = consts_js_1.WIF_TYPES.WIF;
        }
        else if (this.publicKeyType === consts_js_1.PUBLIC_KEY_TYPES.COMPRESSED) {
            this.wifType = consts_js_1.WIF_TYPES.WIF_COMPRESSED;
        }
        else {
            throw new exceptions_js_1.BaseError('Invalid public key type', {
                expected: consts_js_1.PUBLIC_KEY_TYPES.getTypes(), got: this.publicKeyType
            });
        }
        this.wifPrefix = options.wifPrefix;
        this.derivation = new index_js_2.CustomDerivation({
            path: options.path, indexes: options.indexes
        });
    }
    /**
     * Returns the name of this HD implementation.
     * @returns {string} 'BIP32'
     */
    static getName() {
        return 'BIP32';
    }
    /**
     * Forgets the seed and all keys of the previously loaded wallet, so that nothing of it is mixed
     * with the data the instance is initialized from next.
     */
    reset() {
        this.seed = undefined;
        this.strict = undefined;
        this.rootPrivateKey = undefined;
        this.rootPublicKey = undefined;
        this.rootChainCode = undefined;
        this.privateKey = undefined;
        this.publicKey = undefined;
        this.chainCode = undefined;
        this.rootParentFingerprint = (0, utils_js_1.integerToBytes)(0x00, 4);
        this.parentFingerprint = undefined;
        this.fingerprint = undefined;
        this.rootDepth = 0;
        this.rootIndex = 0;
        this.depth = 0;
        this.index = 0;
    }
    /**
     * Converts seed data to bytes, a string must be hex (like Python's bytes.fromhex).
     * @param seed Seed as Uint8Array or hex string
     * @returns {Uint8Array} The seed bytes
     * @throws {SeedError} If the seed data is invalid
     */
    getSeedBytes(seed) {
        if (typeof seed === 'string' && !/^(0x)?([0-9a-fA-F]{2})*$/.test(seed)) {
            throw new exceptions_js_1.SeedError('Invalid seed data');
        }
        try {
            return (0, utils_js_1.getBytes)(seed);
        }
        catch {
            throw new exceptions_js_1.SeedError('Invalid seed data');
        }
    }
    /**
     * Initialize HD wallet from a seed.
     * @param seed Seed as Uint8Array, string, or Seed object
     * @returns {this} The current HD instance
     * @throws {SeedError} If the seed is invalid
     */
    fromSeed(seed) {
        const seedBytes = this.getSeedBytes(seed instanceof index_js_4.Seed ? seed.getSeed() : seed);
        this.reset();
        this.seed = seedBytes;
        if (this.seed.length < 16) {
            throw new exceptions_js_1.BaseError('Invalid seed length', {
                expected: '< 16',
                got: this.seed.length,
            });
        }
        const hmacHalfLength = 64 / 2;
        let hmacData = this.seed;
        let success = false;
        let hmacResult = new Uint8Array(64);
        while (!success) {
            hmacResult = (0, crypto_js_1.hmacSha512)((0, utils_js_1.getHmac)(this.ecc.NAME), hmacData);
            if (this.ecc.NAME === 'Kholaw-Ed25519') {
                success = (hmacResult[31] & 0x20) === 0;
                if (!success)
                    hmacData = hmacResult;
            }
            else {
                const privClass = this.ecc.PRIVATE_KEY;
                success = privClass.isValidBytes(hmacResult.slice(0, hmacHalfLength));
                if (!success)
                    hmacData = hmacResult;
            }
        }
        const tweakMasterKeyBits = (input) => {
            const data = new Uint8Array(input);
            data[0] = (0, utils_js_1.resetBits)(data[0], 0x07);
            data[31] = (0, utils_js_1.resetBits)(data[31], 0x80);
            data[31] = (0, utils_js_1.setBits)(data[31], 0x40);
            return data;
        };
        if (this.ecc.NAME === 'Kholaw-Ed25519') {
            let kl = hmacResult.slice(0, hmacHalfLength);
            const kr = hmacResult.slice(hmacHalfLength);
            kl = new Uint8Array(tweakMasterKeyBits(kl));
            const chainCode = (0, crypto_js_1.hmacSha256)((0, utils_js_1.getHmac)(this.ecc.NAME), (0, utils_js_1.concatBytes)((0, utils_js_1.integerToBytes)(0x01), this.seed));
            this.rootPrivateKey = this.ecc.PRIVATE_KEY.fromBytes((0, utils_js_1.concatBytes)(kl, kr));
            this.rootChainCode = (0, utils_js_1.getBytes)(chainCode);
        }
        else {
            const privBytes = hmacResult.slice(0, hmacHalfLength);
            const chainBytes = hmacResult.slice(hmacHalfLength);
            this.rootPrivateKey = this.ecc.PRIVATE_KEY.fromBytes(privBytes);
            this.rootChainCode = chainBytes;
        }
        this.privateKey = this.rootPrivateKey;
        this.chainCode = this.rootChainCode;
        this.parentFingerprint = (0, utils_js_1.integerToBytes)(0x00, 4);
        this.rootPublicKey = this.rootPrivateKey.getPublicKey();
        this.publicKey = this.rootPublicKey;
        this.strict = true;
        this.fromDerivation(this.derivation);
        return this;
    }
    /**
     * Initialize from extended private key (xprv).
     * @param xprv Extended private key
     * @param encoded Whether the key is encoded in Base58
     * @param strict Whether to enforce root key validation
     * @returns {this} The current HD instance
     * @throws {XPrivateKeyError} If the key is invalid
     */
    fromXPrivateKey(xprv, encoded = true, strict = false) {
        if (!(0, keys_js_1.isValidKey)(xprv, encoded)) {
            throw new exceptions_js_1.XPrivateKeyError('Invalid extended(x) private key');
        }
        const raw = encoded ? (0, base58_js_1.checkDecode)(xprv) : (0, utils_js_1.hexToBytes)(xprv);
        if (![78, 110].includes(raw.length)) {
            throw new exceptions_js_1.XPrivateKeyError('Invalid extended(x) private key');
        }
        if (strict && !(0, keys_js_1.isRootKey)(xprv, encoded)) {
            throw new exceptions_js_1.XPrivateKeyError('Invalid root extended(x) private key');
        }
        const [version, depth, parentFingerprint, index, chainCode, key] = (0, keys_js_1.deserialize)(xprv, encoded);
        if (key[0] !== 0x00) {
            throw new exceptions_js_1.XPrivateKeyError('Invalid extended(x) private key, private key data must start with 0x00');
        }
        if (depth === 0 && (parentFingerprint.some((byte) => byte !== 0) || index !== 0)) {
            throw new exceptions_js_1.XPrivateKeyError('Invalid extended(x) private key, zero depth with non-zero parent fingerprint or index');
        }
        this.reset();
        this.rootChainCode = chainCode;
        this.rootPrivateKey = this.ecc.PRIVATE_KEY.fromBytes(key.slice(1));
        this.rootPublicKey = this.rootPrivateKey.getPublicKey();
        this.rootDepth = depth;
        this.rootParentFingerprint = parentFingerprint;
        this.parentFingerprint = this.rootParentFingerprint;
        this.rootIndex = index;
        this.chainCode = this.rootChainCode;
        this.privateKey = this.rootPrivateKey;
        this.publicKey = this.rootPublicKey;
        this.depth = this.rootDepth;
        this.index = this.rootIndex;
        this.strict = (0, keys_js_1.isRootKey)(xprv, encoded);
        this.fromDerivation(this.derivation);
        return this;
    }
    /**
     * Initialize from extended public key (xpub).
     * @param xpub Extended public key
     * @param encoded Whether the key is encoded in Base58
     * @param strict Whether to enforce root key validation
     * @returns {this} The current HD instance
     * @throws {XPublicKeyError} If the key is invalid
     */
    fromXPublicKey(xpub, encoded = true, strict = false) {
        if (!(0, keys_js_1.isValidKey)(xpub, encoded)) {
            throw new exceptions_js_1.XPublicKeyError('Invalid extended(x) public key');
        }
        const raw = encoded ? (0, base58_js_1.checkDecode)(xpub) : (0, utils_js_1.hexToBytes)(xpub);
        if (raw.length !== 78) {
            throw new exceptions_js_1.XPublicKeyError('Invalid extended(x) public key');
        }
        if (strict && !(0, keys_js_1.isRootKey)(xpub, encoded)) {
            throw new exceptions_js_1.XPublicKeyError('Invalid root extended(x) public key');
        }
        const [version, depth, parentFingerprint, index, chainCode, key] = (0, keys_js_1.deserialize)(xpub, encoded);
        if (depth === 0 && (parentFingerprint.some((byte) => byte !== 0) || index !== 0)) {
            throw new exceptions_js_1.XPublicKeyError('Invalid extended(x) public key, zero depth with non-zero parent fingerprint or index');
        }
        this.reset();
        this.rootChainCode = chainCode;
        this.rootPublicKey = this.ecc.PUBLIC_KEY.fromBytes(key);
        this.rootDepth = depth;
        this.rootParentFingerprint = parentFingerprint;
        this.parentFingerprint = this.rootParentFingerprint;
        this.rootIndex = index;
        this.chainCode = this.rootChainCode;
        this.publicKey = this.rootPublicKey;
        this.depth = this.rootDepth;
        this.index = this.rootIndex;
        this.strict = (0, keys_js_1.isRootKey)(xpub, encoded);
        this.fromDerivation(this.derivation);
        return this;
    }
    /**
     * Initialize from WIF private key.
     * @param wif WIF string
     * @returns {this} The current HD instance
     * @throws {WIFError} If the WIF prefix is missing
     */
    fromWIF(wif) {
        if (!this.wifPrefix) {
            throw new exceptions_js_1.WIFError('WIF prefix is required');
        }
        const wifType = (0, wif_js_1.getWIFType)(wif, this.wifPrefix);
        if (wifType === 'wif-compressed') {
            this.publicKeyType = consts_js_1.PUBLIC_KEY_TYPES.COMPRESSED;
            this.wifType = consts_js_1.WIF_TYPES.WIF_COMPRESSED;
        }
        else {
            this.publicKeyType = consts_js_1.PUBLIC_KEY_TYPES.UNCOMPRESSED;
            this.wifType = consts_js_1.WIF_TYPES.WIF;
        }
        const privKey = (0, wif_js_1.wifToPrivateKey)(wif, this.wifPrefix);
        this.fromPrivateKey(privKey);
        this.strict = null;
        return this;
    }
    /**
     * Initialize from a raw private key.
     * @param privateKey Private key as string
     * @returns {this} The current HD instance
     * @throws {PrivateKeyError} If the private key is invalid
     */
    fromPrivateKey(privateKey) {
        try {
            const bytes = (0, utils_js_1.getBytes)(privateKey);
            const newPrivateKey = this.ecc.PRIVATE_KEY.fromBytes(bytes);
            this.reset();
            this.privateKey = newPrivateKey;
            this.publicKey = this.privateKey.getPublicKey();
            this.strict = null;
            return this;
        }
        catch {
            throw new exceptions_js_1.PrivateKeyError('Invalid private key data');
        }
    }
    /**
     * Initialize from a raw public key.
     * @param publicKey Public key as string
     * @returns {this} The current HD instance
     * @throws {PublicKeyError} If the public key is invalid
     */
    fromPublicKey(publicKey) {
        try {
            const bytes = (0, utils_js_1.getBytes)(publicKey);
            const newPublicKey = this.ecc.PUBLIC_KEY.fromBytes(bytes);
            this.reset();
            this.publicKey = newPublicKey;
            this.strict = null;
            return this;
        }
        catch {
            throw new exceptions_js_1.PublicKeyError('Invalid public key data');
        }
    }
    /**
     * Apply a derivation path to the HD instance.
     * @param derivation Derivation object
     * @returns {this} The current HD instance
     */
    fromDerivation(derivation) {
        this.derivation = (0, utils_js_1.ensureTypeMatch)(derivation, index_js_2.Derivation, { errorClass: exceptions_js_1.DerivationError });
        for (const index of this.derivation.getIndexes()) {
            this.drive(index);
        }
        return this;
    }
    /**
     * Update derivation path after clearing previous derivation.
     * @param derivation Derivation object
     * @returns {this} The current HD instance
     */
    updateDerivation(derivation) {
        this.cleanDerivation();
        this.fromDerivation(derivation);
        return this;
    }
    /**
     * Reset derivation to the root keys.
     * @returns {this} The current HD instance
     */
    cleanDerivation() {
        if (this.rootPrivateKey) {
            this.privateKey = this.rootPrivateKey;
            this.chainCode = this.rootChainCode;
            this.parentFingerprint = this.rootParentFingerprint;
            this.publicKey = this.privateKey.getPublicKey();
            this.derivation.clean();
            this.depth = this.rootDepth;
            this.index = this.rootIndex;
        }
        else if (this.rootPublicKey) {
            this.publicKey = this.rootPublicKey;
            this.chainCode = this.rootChainCode;
            this.parentFingerprint = this.rootParentFingerprint;
            this.derivation.clean();
            this.depth = this.rootDepth;
            this.index = this.rootIndex;
        }
        return this;
    }
    /**
     * Derive a child key at a specific index.
     * @param index Child index
     * @returns {this} The current HD instance
     * @throws {DerivationError} If derivation fails
     */
    drive(index) {
        // BIP32 serializes the depth as a single byte, so extended keys can't be deeper than 255
        if (this.depth >= 255) {
            throw new exceptions_js_1.DerivationError("Derivation depth can't exceed 255");
        }
        const hmacHalfLength = 64 / 2; // sha512 output is 64 bytes
        if (this.ecc.NAME === 'Kholaw-Ed25519') {
            const indexBytes = (0, utils_js_1.integerToBytes)(index, 4, 'little');
            if (this.privateKey) {
                if (index & 0x80000000) {
                    const zHmac = (0, crypto_js_1.hmacSha512)(this.chainCode, (0, utils_js_1.concatBytes)((0, utils_js_1.integerToBytes)(0x00, 1), this.privateKey.getRaw(), indexBytes));
                    const hmac = (0, crypto_js_1.hmacSha512)(this.chainCode, (0, utils_js_1.concatBytes)((0, utils_js_1.integerToBytes)(0x01, 1), this.privateKey.getRaw(), indexBytes));
                    const zl = zHmac.slice(0, hmacHalfLength);
                    const zr = zHmac.slice(hmacHalfLength);
                    const kl = this.privateKey.getRaw().slice(0, hmacHalfLength);
                    const kr = this.privateKey.getRaw().slice(hmacHalfLength);
                    const klInt = (0, utils_js_1.bytesToInteger)(kl, true);
                    const zlInt = (0, utils_js_1.bytesToInteger)(zl.slice(0, 28), true);
                    const left = zlInt * BigInt(8) + klInt;
                    if (left % this.ecc.ORDER === BigInt(0)) {
                        throw new exceptions_js_1.BaseError('Computed child key is not valid, very unlucky index');
                    }
                    const TWO_POW_256 = BigInt(1) << BigInt(256);
                    const krInt = ((0, utils_js_1.bytesToInteger)(zr, true) + (0, utils_js_1.bytesToInteger)(kr, true)) % TWO_POW_256;
                    const newPrivate = index_js_3.KholawEd25519PrivateKey.fromBytes((0, utils_js_1.concatBytes)((0, utils_js_1.integerToBytes)(left, index_js_3.KholawEd25519PrivateKey.getLength() / 2, 'little'), (0, utils_js_1.integerToBytes)(krInt, index_js_3.KholawEd25519PrivateKey.getLength() / 2, 'little')));
                    this.privateKey = newPrivate;
                    this.chainCode = hmac.slice(hmacHalfLength);
                    this.publicKey = newPrivate.getPublicKey();
                }
                else {
                    const zHmac = (0, crypto_js_1.hmacSha512)(this.chainCode, (0, utils_js_1.concatBytes)((0, utils_js_1.integerToBytes)(0x02, 1), this.publicKey.getRawCompressed().slice(1), indexBytes));
                    const hmac = (0, crypto_js_1.hmacSha512)(this.chainCode, (0, utils_js_1.concatBytes)((0, utils_js_1.integerToBytes)(0x03, 1), this.publicKey.getRawCompressed().slice(1), indexBytes));
                    const zlInt = (0, utils_js_1.bytesToInteger)(zHmac.slice(0, 28), true);
                    const tweak = zlInt * BigInt(8);
                    const newPoint = this.publicKey.getPoint().add(this.ecc.GENERATOR.multiply(tweak));
                    if (newPoint.getX() === BigInt(0) && newPoint.getY() === BigInt(1)) {
                        throw new exceptions_js_1.BaseError('Computed public child key is not valid, very unlucky index');
                    }
                    this.publicKey = this.ecc.PUBLIC_KEY.fromPoint(newPoint);
                    this.chainCode = hmac.slice(hmacHalfLength);
                }
            }
            else {
                if (index & 0x80000000) {
                    throw new exceptions_js_1.DerivationError('Hardened derivation path is invalid for xpublic key');
                }
                const zHmac = (0, crypto_js_1.hmacSha512)(this.chainCode, (0, utils_js_1.concatBytes)((0, utils_js_1.integerToBytes)(0x02, 1), this.publicKey.getRawCompressed().slice(1), indexBytes));
                const hmac = (0, crypto_js_1.hmacSha512)(this.chainCode, (0, utils_js_1.concatBytes)((0, utils_js_1.integerToBytes)(0x03, 1), this.publicKey.getRawCompressed().slice(1), indexBytes));
                const zlInt = (0, utils_js_1.bytesToInteger)(zHmac.slice(0, 28), true);
                const tweak = zlInt * BigInt(8);
                const newPoint = this.publicKey.getPoint().add(this.ecc.GENERATOR.multiply(tweak));
                if (newPoint.getX() === BigInt(0) && newPoint.getY() === BigInt(1)) {
                    throw new exceptions_js_1.BaseError('Computed public child key is not valid, very unlucky index');
                }
                this.publicKey = this.ecc.PUBLIC_KEY.fromPoint(newPoint);
                this.chainCode = hmac.slice(hmacHalfLength);
            }
            this.parentFingerprint = (0, utils_js_1.getBytes)(this.getFingerprint());
            this.depth += 1;
            this.index = index;
            this.fingerprint = (0, utils_js_1.getBytes)(this.getFingerprint());
            return this;
        }
        else if (['SLIP10-Ed25519', 'SLIP10-Ed25519-Blake2b', 'SLIP10-Ed25519-Monero'].includes(this.ecc.NAME)) {
            if (!this.privateKey) {
                throw new exceptions_js_1.DerivationError(`On ${this.ecc.NAME} ECC, public key derivation is not supported`);
            }
            const indexBytes = (0, utils_js_1.integerToBytes)(index, 4, 'big'); // struct.pack(">L", index)
            const data = (0, utils_js_1.concatBytes)((0, utils_js_1.integerToBytes)(0x00, 1), this.privateKey.getRaw(), indexBytes);
            const hmac = (0, crypto_js_1.hmacSha512)(this.chainCode, data);
            const hmacL = hmac.slice(0, hmacHalfLength);
            const hmacR = hmac.slice(hmacHalfLength);
            const newPrivateKey = this.ecc.PRIVATE_KEY.fromBytes(hmacL);
            this.privateKey = newPrivateKey;
            this.chainCode = hmacR;
            this.publicKey = newPrivateKey.getPublicKey();
            this.parentFingerprint = (0, utils_js_1.getBytes)(this.getFingerprint());
            this.depth += 1;
            this.index = index;
            this.fingerprint = (0, utils_js_1.getBytes)(this.getFingerprint());
            return this;
        }
        else if (['SLIP10-Nist256p1', 'SLIP10-Secp256k1'].includes(this.ecc.NAME)) {
            const indexBytes = (0, utils_js_1.integerToBytes)(index, 4, 'big');
            if (!this.rootPrivateKey && !this.rootPublicKey) {
                throw new exceptions_js_1.DerivationError('You can\'t drive this, root/master key are required');
            }
            if (!this.chainCode) {
                throw new exceptions_js_1.DerivationError('You can\'t drive private_key and private_key');
            }
            let data;
            if (index & 0x80000000) {
                if (!this.privateKey) {
                    throw new exceptions_js_1.DerivationError('Hardened derivation path is invalid for xpublic key');
                }
                data = (0, utils_js_1.concatBytes)((0, utils_js_1.integerToBytes)(0x00, 1), this.privateKey.getRaw(), indexBytes);
            }
            else {
                data = (0, utils_js_1.concatBytes)(this.publicKey.getRawCompressed(), indexBytes);
            }
            const order = this.ecc.ORDER;
            let hmacL;
            let hmacR;
            let hmacLInt;
            let keyInt = BigInt(0);
            while (true) {
                const hmac = (0, crypto_js_1.hmacSha512)(this.chainCode, data);
                hmacL = hmac.slice(0, hmacHalfLength);
                hmacR = hmac.slice(hmacHalfLength);
                hmacLInt = (0, utils_js_1.bytesToInteger)(hmacL);
                if (hmacLInt < order) {
                    if (this.privateKey) {
                        const privInt = (0, utils_js_1.bytesToInteger)(this.privateKey.getRaw());
                        keyInt = (hmacLInt + privInt) % order;
                        if (keyInt !== BigInt(0)) {
                            break;
                        }
                    }
                    else {
                        break;
                    }
                }
                if (this.ecc.NAME !== 'SLIP10-Nist256p1') {
                    // BIP32 defines no key for this index, the next index has to be used instead
                    throw new exceptions_js_1.DerivationError(`Computed child key is not valid for index ${index}, use the next index`);
                }
                // SLIP-0010 retries with the right half until the key is valid
                data = (0, utils_js_1.concatBytes)((0, utils_js_1.integerToBytes)(0x01, 1), hmacR, indexBytes);
            }
            if (this.privateKey) {
                const newPriv = this.ecc.PRIVATE_KEY.fromBytes((0, utils_js_1.integerToBytes)(keyInt, 32));
                this.parentFingerprint = (0, utils_js_1.getBytes)(this.getFingerprint());
                this.privateKey = newPriv;
                this.chainCode = hmacR;
                this.publicKey = newPriv.getPublicKey();
            }
            else {
                const tweak = hmacLInt;
                const newPoint = this.publicKey.getPoint().add(this.ecc.GENERATOR.multiply(tweak));
                const newPub = this.ecc.PUBLIC_KEY.fromPoint(newPoint);
                this.parentFingerprint = (0, utils_js_1.getBytes)(this.getFingerprint());
                this.chainCode = hmacR;
                this.publicKey = newPub;
            }
            this.depth += 1;
            this.index = index;
            this.fingerprint = (0, utils_js_1.getBytes)(this.getFingerprint());
            return this;
        }
    }
    /**
     * Returns the seed as a string.
     * @returns {string | null} Seed or null if not set
     */
    getSeed() {
        return this.seed ? (0, utils_js_1.bytesToString)(this.seed) : null;
    }
    getRootXPrivateKey(version = index_js_1.Bitcoin.NETWORKS.MAINNET.XPRIVATE_KEY_VERSIONS.P2PKH, encoded = true) {
        if (!this.getRootPrivateKey() || !this.getRootChainCode())
            return null;
        return (0, keys_js_1.serialize)(typeof version === 'number' ? (0, utils_js_1.integerToBytes)(version) : version, this.rootDepth, this.rootParentFingerprint, this.rootIndex, this.getRootChainCode(), '00' + this.getRootPrivateKey(), encoded);
    }
    getRootXPublicKey(version = index_js_1.Bitcoin.NETWORKS.MAINNET.XPUBLIC_KEY_VERSIONS.P2PKH, encoded = true) {
        if (!this.getRootChainCode())
            return null;
        return (0, keys_js_1.serialize)(typeof version === 'number' ? (0, utils_js_1.integerToBytes)(version) : version, this.rootDepth, this.rootParentFingerprint, this.rootIndex, this.getRootChainCode(), this.getRootPublicKey(consts_js_1.PUBLIC_KEY_TYPES.COMPRESSED), encoded);
    }
    getRootPrivateKey() {
        return this.rootPrivateKey ? (0, utils_js_1.bytesToString)(this.rootPrivateKey.getRaw()) : null;
    }
    getRootWIF(wifType) {
        if (!this.wifPrefix || !this.getRootPrivateKey())
            return null;
        const type = wifType ?? this.wifType;
        if (!Object.values(consts_js_1.WIF_TYPES).includes(type)) {
            throw new exceptions_js_1.BaseError(`Invalid ${this.getName()} WIF type`, {
                expected: Object.values(consts_js_1.WIF_TYPES),
                got: type
            });
        }
        return (0, wif_js_1.privateKeyToWIF)(this.getRootPrivateKey(), type, this.wifPrefix);
    }
    getRootChainCode() {
        return this.rootChainCode ? (0, utils_js_1.bytesToString)(this.rootChainCode) : null;
    }
    getRootPublicKey(publicKeyType = this.publicKeyType) {
        if (!this.rootPublicKey)
            return null;
        if (publicKeyType === consts_js_1.PUBLIC_KEY_TYPES.UNCOMPRESSED) {
            return (0, utils_js_1.bytesToString)(this.rootPublicKey.getRawUncompressed());
        }
        else if (publicKeyType === consts_js_1.PUBLIC_KEY_TYPES.COMPRESSED) {
            return (0, utils_js_1.bytesToString)(this.rootPublicKey.getRawCompressed());
        }
        throw new exceptions_js_1.BaseError(`Invalid ${this.getName()} public key type`, {
            expected: Object.values(consts_js_1.PUBLIC_KEY_TYPES),
            got: publicKeyType
        });
    }
    getXPrivateKey(version = index_js_1.Bitcoin.NETWORKS.MAINNET.XPRIVATE_KEY_VERSIONS.P2PKH, encoded = true) {
        if (!this.getPrivateKey() || !this.getChainCode())
            return null;
        return (0, keys_js_1.serialize)(typeof version === 'number' ? (0, utils_js_1.integerToBytes)(version) : version, this.depth, this.getParentFingerprint(), this.index, this.getChainCode(), '00' + this.getPrivateKey(), encoded);
    }
    getXPublicKey(version = index_js_1.Bitcoin.NETWORKS.MAINNET.XPUBLIC_KEY_VERSIONS.P2PKH, encoded = true) {
        if (!this.getChainCode())
            return null;
        return (0, keys_js_1.serialize)(typeof version === 'number' ? (0, utils_js_1.integerToBytes)(version) : version, this.depth, this.getParentFingerprint(), this.index, this.getChainCode(), this.getPublicKey(consts_js_1.PUBLIC_KEY_TYPES.COMPRESSED), encoded);
    }
    getPrivateKey() {
        return this.privateKey ? (0, utils_js_1.bytesToString)(this.privateKey.getRaw()) : null;
    }
    getWIF(wifType) {
        if (!this.wifPrefix || !this.getPrivateKey())
            return null;
        const type = wifType ?? this.wifType;
        if (!Object.values(consts_js_1.WIF_TYPES).includes(type)) {
            throw new exceptions_js_1.BaseError(`Invalid WIF type`, {
                expected: Object.values(consts_js_1.WIF_TYPES), got: type
            });
        }
        return (0, wif_js_1.privateKeyToWIF)(this.getPrivateKey(), type, this.wifPrefix);
    }
    getWIFType() {
        return this.getWIF() ? this.wifType : null;
    }
    getChainCode() {
        return this.chainCode ? (0, utils_js_1.bytesToString)(this.chainCode) : null;
    }
    getPublicKey(publicKeyType = this.publicKeyType) {
        const type = publicKeyType ?? this.publicKeyType;
        if (!Object.values(consts_js_1.PUBLIC_KEY_TYPES).includes(type)) {
            throw new exceptions_js_1.BaseError(`Invalid public key type`, {
                expected: Object.values(consts_js_1.PUBLIC_KEY_TYPES), got: type
            });
        }
        return type === consts_js_1.PUBLIC_KEY_TYPES.UNCOMPRESSED
            ? this.getUncompressed() : this.getCompressed();
    }
    getPublicKeyType() {
        return this.publicKeyType;
    }
    getCompressed() {
        return (0, utils_js_1.bytesToString)(this.publicKey.getRawCompressed());
    }
    getUncompressed() {
        return (0, utils_js_1.bytesToString)(this.publicKey.getRawUncompressed());
    }
    getHash() {
        return (0, utils_js_1.bytesToString)((0, crypto_js_1.ripemd160)((0, crypto_js_1.sha256)(this.getPublicKey())));
    }
    getFingerprint() {
        return this.getHash().slice(0, 8);
    }
    getParentFingerprint() {
        return this.parentFingerprint ? (0, utils_js_1.bytesToString)(this.parentFingerprint) : null;
    }
    getDepth() {
        return this.depth;
    }
    getPath() {
        return this.derivation.getPath();
    }
    getIndex() {
        return this.index;
    }
    getIndexes() {
        return this.derivation.getIndexes();
    }
    getStrict() {
        return this.strict ?? null;
    }
    /**
     * Generate a cryptocurrency address using current public key.
     * Supports multiple address formats like P2PKH, P2SH, P2TR, P2WPKH, etc.
     * @param options Address generation options
     * @returns {string} Encoded address
     * @throws {AddressError} If the address type is invalid
     */
    getAddress(options = {
        address: index_js_1.Bitcoin.ADDRESSES.P2PKH,
        publicKeyAddressPrefix: index_js_1.Bitcoin.NETWORKS.MAINNET.PUBLIC_KEY_ADDRESS_PREFIX,
        scriptAddressPrefix: index_js_1.Bitcoin.NETWORKS.MAINNET.SCRIPT_ADDRESS_PREFIX,
        hrp: index_js_1.Bitcoin.NETWORKS.MAINNET.HRP
    }) {
        const address = options.address ?? index_js_1.Bitcoin.ADDRESSES.P2PKH;
        const publicKeyAddressPrefix = options.publicKeyAddressPrefix ?? index_js_1.Bitcoin.NETWORKS.MAINNET.PUBLIC_KEY_ADDRESS_PREFIX;
        const scriptAddressPrefix = options.scriptAddressPrefix ?? index_js_1.Bitcoin.NETWORKS.MAINNET.SCRIPT_ADDRESS_PREFIX;
        const hrp = options.hrp ?? index_js_1.Bitcoin.NETWORKS.MAINNET.HRP;
        // Defaults to the Bitcoin mainnet witness version of the address type (P2TR is version 1)
        const witnessVersion = options.witnessVersion ?? index_js_1.Bitcoin.NETWORKS.MAINNET.WITNESS_VERSIONS.getWitnessVersion(address);
        if (address === index_js_5.P2PKHAddress.getName()) {
            return index_js_5.P2PKHAddress.encode(this.publicKey, {
                publicKeyAddressPrefix: publicKeyAddressPrefix,
                publicKeyType: this.publicKeyType
            });
        }
        else if (address === index_js_5.P2SHAddress.getName()) {
            return index_js_5.P2SHAddress.encode(this.publicKey, {
                scriptAddressPrefix: scriptAddressPrefix,
                publicKeyType: this.publicKeyType
            });
        }
        else if (address === index_js_5.P2TRAddress.getName()) {
            return index_js_5.P2TRAddress.encode(this.publicKey, {
                hrp: hrp,
                witnessVersion: witnessVersion,
                publicKeyType: this.publicKeyType
            });
        }
        else if (address === index_js_5.P2WPKHAddress.getName()) {
            return index_js_5.P2WPKHAddress.encode(this.publicKey, {
                hrp: hrp,
                witnessVersion: witnessVersion,
                publicKeyType: this.publicKeyType
            });
        }
        else if (address === index_js_5.P2WPKHInP2SHAddress.getName()) {
            return index_js_5.P2WPKHInP2SHAddress.encode(this.publicKey, {
                scriptAddressPrefix: scriptAddressPrefix,
                publicKeyType: this.publicKeyType
            });
        }
        else if (address === index_js_5.P2WSHAddress.getName()) {
            return index_js_5.P2WSHAddress.encode(this.publicKey, {
                hrp: hrp,
                witnessVersion: witnessVersion,
                publicKeyType: this.publicKeyType
            });
        }
        else if (address === index_js_5.P2WSHInP2SHAddress.getName()) {
            return index_js_5.P2WSHInP2SHAddress.encode(this.publicKey, {
                scriptAddressPrefix: scriptAddressPrefix,
                publicKeyType: this.publicKeyType
            });
        }
        throw new exceptions_js_1.AddressError(`Invalid ${this.getName()} address`, {
            expected: [
                index_js_5.P2PKHAddress.getName(),
                index_js_5.P2SHAddress.getName(),
                index_js_5.P2TRAddress.getName(),
                index_js_5.P2WPKHAddress.getName(),
                index_js_5.P2WPKHInP2SHAddress.getName(),
                index_js_5.P2WSHAddress.getName(),
                index_js_5.P2WSHInP2SHAddress.getName()
            ],
            got: address
        });
    }
}
exports.BIP32HD = BIP32HD;
//# sourceMappingURL=bip32.js.map