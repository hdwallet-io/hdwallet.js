// SPDX-License-Identifier: MIT

import { TheOpenNetwork } from '../cryptocurrencies/index.js';
import { sha256, xmodemCrc } from '../crypto.js';
import { SLIP10Ed25519PublicKey, PublicKey, validateAndGetPublicKey } from '../eccs/index.js';
import { bytesToString, concatBytes, equalBytes, getBytes, integerToBytes } from '../utils.js';
import { AddressOptionsInterface } from '../interfaces.js';
import { AddressError } from '../exceptions.js';
import { Address } from './address.js';

// Representation hash and depth of the official wallet contract code cells,
// https://docs.ton.org/participate/wallets/contracts
const WALLET_CODES: Record<string, [Uint8Array, number]> = {
  v4r2: [getBytes('feb5ff6820e2ff0d9483e7e0d62c817d846789fb4ae580c878866d959dabd5c0'), 7],
  v5r1: [getBytes('20834b7b72b112147e1b2fb457b84e74d1a30f04f737d4f62a668e9552d2b72f'), 6]
};

/**
 * Formats an unsigned integer as a fixed-width string of bits.
 * @param {number | bigint} value - The unsigned integer.
 * @param {number} width - The number of bits.
 * @returns {string} The bits as a string of "0" and "1".
 */
function toBits(value: number | bigint, width: number): string {
  return BigInt(value).toString(2).padStart(width, '0');
}

/**
 * Computes the representation hash of an ordinary TON cell.
 * @param {string} bits - The cell data as a string of "0" and "1".
 * @param {[Uint8Array, number][]} refs - The [hash, depth] of each referenced cell.
 * @returns {Uint8Array} The cell hash.
 */
export function cellHash(bits: string, refs: [Uint8Array, number][] = []): Uint8Array {
  const descriptors = new Uint8Array([refs.length, Math.floor(bits.length / 8) + Math.ceil(bits.length / 8)]);
  if (bits.length % 8) { // Pad incomplete bytes with a "1" bit followed by "0" bits
    bits += '1' + '0'.repeat(7 - (bits.length % 8));
  }
  const data = new Uint8Array(bits.length / 8);
  for (let i = 0; i < data.length; i++) {
    data[i] = parseInt(bits.slice(i * 8, i * 8 + 8), 2);
  }
  return sha256(concatBytes(
    descriptors,
    data,
    ...refs.map(([, depth]) => integerToBytes(depth, 2)),
    ...refs.map(([hash]) => hash)
  ));
}

/**
 * Class representing a The-Open-Network (TON) user-friendly wallet address.
 * Provides methods for encoding public keys to v4r2 or v5r1 wallet addresses and decoding them back to their account ID.
 */
export class TheOpenNetworkAddress extends Address {

  static workchain: number = TheOpenNetwork.PARAMS.WORKCHAIN;
  static walletVersion: string = TheOpenNetwork.PARAMS.DEFAULT_WALLET_VERSION;

  /**
   * Returns the name of the cryptocurrency.
   * @returns {string} The name of the cryptocurrency ("The-Open-Network").
   */
  static getName(): string {
    return 'The-Open-Network';
  }

  /**
   * Computes the account ID of a wallet contract, the hash of its StateInit.
   *
   * @param {Uint8Array} publicKey - The 32-byte Ed25519 public key.
   * @param {string} walletVersion - The wallet contract version, "v4r2" or "v5r1".
   * @param {number} workchain - The workchain, 0 (basechain) or -1 (masterchain).
   * @param {string} networkType - The network, "mainnet" or "testnet".
   * @returns {Uint8Array} The 32-byte account ID.
   * @throws {AddressError} If the wallet version is invalid.
   */
  static getAccountID(
    publicKey: Uint8Array, walletVersion: string, workchain: number, networkType: string
  ): Uint8Array {

    if (!(walletVersion in WALLET_CODES)) {
      throw new AddressError('Invalid wallet version', { expected: Object.keys(WALLET_CODES), got: walletVersion });
    }
    const publicKeyBits = toBits(BigInt('0x' + bytesToString(publicKey)), 256);

    let dataBits: string;
    if (walletVersion === 'v4r2') {
      const walletID = (TheOpenNetwork.PARAMS.WALLET_ID + workchain) >>> 0;
      // seqno, wallet_id, public_key, empty plugins dictionary
      dataBits = toBits(0, 32) + toBits(walletID, 32) + publicKeyBits + '0';
    } else {
      const globalID = networkType === 'testnet' ?
        TheOpenNetwork.PARAMS.TESTNET_GLOBAL_ID : TheOpenNetwork.PARAMS.MAINNET_GLOBAL_ID;
      // Client context: 1 bit flag, workchain, wallet version 0 (v5r1) and subwallet number 0
      const context = ((1 << 31) | ((workchain & 0xff) << 23)) >>> 0;
      const walletID = (globalID ^ context) >>> 0;
      // is_signature_allowed, seqno, wallet_id, public_key, empty extensions dictionary
      dataBits = '1' + toBits(0, 32) + toBits(walletID, 32) + publicKeyBits + '0';
    }

    // StateInit: no split_depth, no special, code and data present, no library
    return cellHash('00110', [WALLET_CODES[walletVersion], [cellHash(dataBits), 0]]);
  }

  /**
   * Encodes a public key into a TON user-friendly wallet address.
   *
   * @param {Uint8Array | string | PublicKey} publicKey - The Ed25519 public key to encode.
   * @param {AddressOptionsInterface} options - Optional encoding options:
   *   - walletVersion: wallet contract version, "v4r2" (default) or "v5r1"
   *   - bounceable: bounceable ("EQ...") or non-bounceable ("UQ...", default) address
   *   - networkType: "mainnet" (default) or "testnet"
   *   - workchain: 0 for basechain (default) or -1 for masterchain
   * @returns {string} The base64url encoded TON address.
   * @throws {AddressError} If the wallet version or workchain is invalid.
   */
  static encode(
    publicKey: Uint8Array | string | PublicKey, options: AddressOptionsInterface = { }
  ): string {

    const pk = validateAndGetPublicKey(publicKey, SLIP10Ed25519PublicKey);
    const walletVersion = options.walletVersion || this.walletVersion;
    const bounceable = options.bounceable ?? TheOpenNetwork.PARAMS.DEFAULT_BOUNCEABLE;
    const networkType = options.networkType || 'mainnet';
    const workchain = options.workchain ?? this.workchain;
    if (![0, -1].includes(workchain)) {
      throw new AddressError('Invalid workchain', { expected: [0, -1], got: workchain });
    }

    let tag = bounceable ? TheOpenNetwork.PARAMS.BOUNCEABLE_TAG : TheOpenNetwork.PARAMS.NON_BOUNCEABLE_TAG;
    if (networkType === 'testnet') {
      tag |= TheOpenNetwork.PARAMS.TESTNET_FLAG;
    }
    const payload = concatBytes(
      new Uint8Array([tag, workchain & 0xff]),
      this.getAccountID(pk.getRawCompressed().slice(1), walletVersion, workchain, networkType)
    );
    const data = concatBytes(payload, xmodemCrc(payload));
    return btoa(String.fromCharCode(...data)).replace(/\+/g, '-').replace(/\//g, '_');
  }

  /**
   * Decodes a TON user-friendly address into its account ID.
   *
   * @param {string} address - The TON address to decode, base64url or base64 encoded.
   * @param {AddressOptionsInterface} options - Optional decoding options:
   *   - networkType: expected network, "mainnet" (default) or "testnet"
   * @returns {string} The account ID as a string.
   * @throws {AddressError} If the length, encoding, checksum, tag, network or workchain is invalid.
   */
  static decode(address: string, options: AddressOptionsInterface = { }): string {

    const networkType = options.networkType || 'mainnet';
    if (address.length !== 48) {
      throw new AddressError('Invalid length', { expected: 48, got: address.length });
    }
    const base64 = address.replace(/-/g, '+').replace(/_/g, '/');
    if (!/^[A-Za-z0-9+/]{48}$/.test(base64)) {
      throw new AddressError('Invalid base64 address');
    }
    const data = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));

    const payload = data.slice(0, 34);
    const checksum = data.slice(34);
    if (!equalBytes(xmodemCrc(payload), checksum)) {
      throw new AddressError('Invalid checksum');
    }

    const tag = payload[0];
    const isTestnet = Boolean(tag & TheOpenNetwork.PARAMS.TESTNET_FLAG);
    if (![TheOpenNetwork.PARAMS.BOUNCEABLE_TAG, TheOpenNetwork.PARAMS.NON_BOUNCEABLE_TAG].includes(
      tag & ~TheOpenNetwork.PARAMS.TESTNET_FLAG
    )) {
      throw new AddressError('Invalid tag', { got: `0x${tag.toString(16)}` });
    }
    if (isTestnet !== (networkType === 'testnet')) {
      throw new AddressError('Invalid network', { expected: networkType, got: isTestnet ? 'testnet' : 'mainnet' });
    }
    if (![0x00, 0xff].includes(payload[1])) {
      throw new AddressError('Invalid workchain', { expected: [0, -1], got: payload[1] });
    }

    return bytesToString(payload.slice(2));
  }
}
