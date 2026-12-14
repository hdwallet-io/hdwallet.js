"use strict";
// SPDX-License-Identifier: MIT
Object.defineProperty(exports, "__esModule", { value: true });
exports.SCRYPT_P = exports.SCRYPT_R = exports.SCRYPT_N = exports.FLAGS = exports.PUBLIC_KEY_TYPES = exports.WIF_TYPES = exports.NP = exports.CONFIRMATION_CODE_PREFIX = exports.MAGIC_NO_LOT_AND_SEQUENCE_COMPRESSED_FLAG = exports.MAGIC_NO_LOT_AND_SEQUENCE_UNCOMPRESSED_FLAG = exports.MAGIC_LOT_AND_SEQUENCE_COMPRESSED_FLAG = exports.MAGIC_LOT_AND_SEQUENCE_UNCOMPRESSED_FLAG = exports.MAGIC_NO_LOT_AND_SEQUENCE = exports.MAGIC_LOT_AND_SEQUENCE = exports.NO_EC_MULTIPLIED_WIF_COMPRESSED_FLAG = exports.NO_EC_MULTIPLIED_WIF_FLAG = exports.EC_MULTIPLIED_PRIVATE_KEY_PREFIX = exports.NO_EC_MULTIPLIED_PRIVATE_KEY_PREFIX = void 0;
// Non-EC-multiplied & EC-multiplied private key prefixes
exports.NO_EC_MULTIPLIED_PRIVATE_KEY_PREFIX = 0x0142;
exports.EC_MULTIPLIED_PRIVATE_KEY_PREFIX = 0x0143;
// Non-EC-multiplied Wallet Import Format (WIF) flags
exports.NO_EC_MULTIPLIED_WIF_FLAG = 0xc0;
exports.NO_EC_MULTIPLIED_WIF_COMPRESSED_FLAG = 0xe0;
// Magic bytes of intermediate passphrases, with and without lot and sequence
exports.MAGIC_LOT_AND_SEQUENCE = 0x2ce9b3e1ff39e251n;
exports.MAGIC_NO_LOT_AND_SEQUENCE = 0x2ce9b3e1ff39e253n;
// EC-multiplied flags, with and without lot and sequence
exports.MAGIC_LOT_AND_SEQUENCE_UNCOMPRESSED_FLAG = 0x04;
exports.MAGIC_LOT_AND_SEQUENCE_COMPRESSED_FLAG = 0x24;
exports.MAGIC_NO_LOT_AND_SEQUENCE_UNCOMPRESSED_FLAG = 0x00;
exports.MAGIC_NO_LOT_AND_SEQUENCE_COMPRESSED_FLAG = 0x20;
// Confirmation code prefix
exports.CONFIRMATION_CODE_PREFIX = 0x643bf6a89an;
// Order of the secp256k1 group
exports.NP = 0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n;
// Wallet Import Format (WIF) and public key types
exports.WIF_TYPES = ['wif', 'wif-compressed'];
exports.PUBLIC_KEY_TYPES = ['uncompressed', 'compressed'];
// Flags that mean compression, lot & sequence, non-EC, EC and illegal
exports.FLAGS = {
    compression: [
        exports.MAGIC_NO_LOT_AND_SEQUENCE_COMPRESSED_FLAG, exports.MAGIC_LOT_AND_SEQUENCE_COMPRESSED_FLAG, 0x28, 0x2c, 0x30, 0x34, 0x38, 0x3c, 0xe0, 0xe8, 0xf0, 0xf8
    ],
    lotAndSequence: [
        exports.MAGIC_LOT_AND_SEQUENCE_UNCOMPRESSED_FLAG, exports.MAGIC_LOT_AND_SEQUENCE_COMPRESSED_FLAG, 0x0c, 0x14, 0x1c, 0x2c, 0x34, 0x3c
    ],
    nonEC: [
        exports.NO_EC_MULTIPLIED_WIF_FLAG, exports.NO_EC_MULTIPLIED_WIF_COMPRESSED_FLAG, 0xc8, 0xd0, 0xd8, 0xe8, 0xf0, 0xf8
    ],
    ec: [
        0x00, 0x04, 0x08, 0x0c, 0x10, 0x14, 0x18, 0x1c, 0x20, 0x24, 0x28, 0x2c, 0x30, 0x34, 0x38, 0x3c
    ],
    illegal: [
        0xc4, 0xcc, 0xd4, 0xdc, 0xe4, 0xec, 0xf4, 0xfc
    ]
};
// Default scrypt cost of the passphrase step (BIP38 fixes N=16384, r=8, p=8)
exports.SCRYPT_N = 16384;
exports.SCRYPT_R = 8;
exports.SCRYPT_P = 8;
//# sourceMappingURL=consts.js.map