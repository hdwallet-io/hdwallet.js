// SPDX-License-Identifier: MIT

// Non-EC-multiplied & EC-multiplied private key prefixes
export const NO_EC_MULTIPLIED_PRIVATE_KEY_PREFIX: number = 0x0142;
export const EC_MULTIPLIED_PRIVATE_KEY_PREFIX: number = 0x0143;
// Non-EC-multiplied Wallet Import Format (WIF) flags
export const NO_EC_MULTIPLIED_WIF_FLAG: number = 0xc0;
export const NO_EC_MULTIPLIED_WIF_COMPRESSED_FLAG: number = 0xe0;
// Magic bytes of intermediate passphrases, with and without lot and sequence
export const MAGIC_LOT_AND_SEQUENCE: bigint = 0x2ce9b3e1ff39e251n;
export const MAGIC_NO_LOT_AND_SEQUENCE: bigint = 0x2ce9b3e1ff39e253n;
// EC-multiplied flags, with and without lot and sequence
export const MAGIC_LOT_AND_SEQUENCE_UNCOMPRESSED_FLAG: number = 0x04;
export const MAGIC_LOT_AND_SEQUENCE_COMPRESSED_FLAG: number = 0x24;
export const MAGIC_NO_LOT_AND_SEQUENCE_UNCOMPRESSED_FLAG: number = 0x00;
export const MAGIC_NO_LOT_AND_SEQUENCE_COMPRESSED_FLAG: number = 0x20;
// Confirmation code prefix
export const CONFIRMATION_CODE_PREFIX: bigint = 0x643bf6a89an;
// Order of the secp256k1 group
export const NP: bigint = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141n;
// Wallet Import Format (WIF) and public key types
export const WIF_TYPES: string[] = ['wif', 'wif-compressed'];
export const PUBLIC_KEY_TYPES: string[] = ['uncompressed', 'compressed'];
// Flags that mean compression, lot & sequence, non-EC, EC and illegal
export const FLAGS: Record<'compression' | 'lotAndSequence' | 'nonEC' | 'ec' | 'illegal', number[]> = {
  compression: [
    MAGIC_NO_LOT_AND_SEQUENCE_COMPRESSED_FLAG, MAGIC_LOT_AND_SEQUENCE_COMPRESSED_FLAG, 0x28, 0x2c, 0x30, 0x34, 0x38, 0x3c, 0xe0, 0xe8, 0xf0, 0xf8
  ],
  lotAndSequence: [
    MAGIC_LOT_AND_SEQUENCE_UNCOMPRESSED_FLAG, MAGIC_LOT_AND_SEQUENCE_COMPRESSED_FLAG, 0x0c, 0x14, 0x1c, 0x2c, 0x34, 0x3c
  ],
  nonEC: [
    NO_EC_MULTIPLIED_WIF_FLAG, NO_EC_MULTIPLIED_WIF_COMPRESSED_FLAG, 0xc8, 0xd0, 0xd8, 0xe8, 0xf0, 0xf8
  ],
  ec: [
    0x00, 0x04, 0x08, 0x0c, 0x10, 0x14, 0x18, 0x1c, 0x20, 0x24, 0x28, 0x2c, 0x30, 0x34, 0x38, 0x3c
  ],
  illegal: [
    0xc4, 0xcc, 0xd4, 0xdc, 0xe4, 0xec, 0xf4, 0xfc
  ]
};
// Default scrypt cost of the passphrase step (BIP38 fixes N=16384, r=8, p=8)
export const SCRYPT_N: number = 16384;
export const SCRYPT_R: number = 8;
export const SCRYPT_P: number = 8;
