// SPDX-License-Identifier: MIT

export interface ErrorOptions {
  expected?: any;
  got?: any;
  detail?: string;
}

/** Base class of every error thrown by @hdwallet/bip38. */
export class BIP38Error extends Error {

  constructor(message: string, options?: ErrorOptions) {
    const expected = Array.isArray(options?.expected)
      ? options!.expected.map((item: any) => `'${item}'`).join(', ')
      : options?.expected;
    const facts: string[] = [];
    if (expected !== undefined) facts.push(`expected: ${expected}`);
    if (options?.got !== undefined) facts.push(`got: '${options.got}'`);
    super([
      facts.length ? `${message}, (${facts.join(' | ')})` : message, options?.detail
    ].filter(Boolean).join(' '));
    this.name = new.target.name;
  }
}

/** A cryptocurrency class that is not valid, or does not support BIP38. */
export class CryptocurrencyError extends BIP38Error { }

/** A network the cryptocurrency does not have. */
export class NetworkError extends BIP38Error { }

/** A secp256k1 key or point that is not valid. */
export class Secp256k1Error extends BIP38Error { }

/** A Wallet Import Format (WIF) key, encrypted WIF or WIF type that is not valid. */
export class WIFError extends BIP38Error { }

/** A wrong passphrase, or an intermediate code (passphrase...) that is not valid. */
export class PassphraseError extends BIP38Error { }
