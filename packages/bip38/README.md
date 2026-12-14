# Bitcoin Improvement Proposal - 0038 / BIP38

> This library is still under development and not ready for production use.

[![Build Status](https://img.shields.io/github/actions/workflow/status/hdwallet-io/hdwallet.js/tests.yml)](https://github.com/hdwallet-io/hdwallet.js/actions/workflows/tests.yml)
[![NPM Version](https://img.shields.io/npm/v/@hdwallet/bip38)](https://www.npmjs.com/package/@hdwallet/bip38)
[![NPM License](https://img.shields.io/npm/l/%40hdwallet%2Fbip38?color=%23000000)](https://www.npmjs.com/package/@hdwallet/bip38)
[![NPM Downloads](https://img.shields.io/npm/d18m/%40hdwallet%2Fbip38)](https://www.npmjs.com/package/@hdwallet/bip38)

A TypeScript implementation of [BIP38](https://github.com/bitcoin/bips/blob/master/bip-0038.mediawiki), passphrase-protected private keys, for Bitcoin and 150+ other cryptocurrencies.

It encrypts and decrypts Wallet Import Format (WIF) keys with a passphrase, and creates EC-multiplied keys from an intermediate code, so someone can make a key for you without ever knowing your passphrase. It is built on [@hdwallet/core](https://www.npmjs.com/package/@hdwallet/core): the cryptocurrencies, secp256k1 keys, Base58 and WIF all come from there.

It is a port of [python-bip38](https://github.com/hdwallet-io/python-bip38), passes the same test vectors, and keys made by either library decrypt in the other.

## Installation

```sh
npm install @hdwallet/bip38 @hdwallet/core
```

`@hdwallet/core` is a peer dependency, so your app and this package share one copy of it.

## Quick Usage

### No EC multiply

Encrypt a WIF key you already have:

```ts
import { BIP38 } from '@hdwallet/bip38';
import { Bitcoin } from '@hdwallet/core/cryptocurrencies';

const bip38 = new BIP38(Bitcoin, 'mainnet');

const encryptedWIF = await bip38.encrypt('L44B5gGEpqEDRS9vVPz7QT35jcBG2r3CZwSwQ4fCewXAhAhqGVpP', 'TestingOneTwoThree');
// '6PYNKZ1EAgYgmQfmNVamxyXVWHzK5s6DGhwP4J5o44cvXdoY7sRzhtpUeo'

await bip38.decrypt(encryptedWIF, 'TestingOneTwoThree');
// 'L44B5gGEpqEDRS9vVPz7QT35jcBG2r3CZwSwQ4fCewXAhAhqGVpP'

await bip38.decrypt(encryptedWIF, 'TestingOneTwoThree', { detail: true });
// {
//   wif: 'L44B5gGEpqEDRS9vVPz7QT35jcBG2r3CZwSwQ4fCewXAhAhqGVpP',
//   privateKey: 'cbf4b9f70470856bb4f40f80b87edb90865997ffee6df315ab166d713af433a5',
//   wifType: 'wif-compressed',
//   publicKey: '02d2ce831dd06e5c1f5b1121ef34c2af4bcb01b126e309234adbc3561b60c9360e',
//   publicKeyType: 'compressed',
//   seed: null,
//   address: '164MQi977u9GUteHr4EPH27VkkdxmfCvGW',
//   lot: null,
//   sequence: null
// }
```

### EC multiply

The owner makes an intermediate code from the passphrase and hands it out. Anyone with the code can create new encrypted keys, but only the passphrase decrypts them:

```ts
import { BIP38 } from '@hdwallet/bip38';
import { Bitcoin } from '@hdwallet/core/cryptocurrencies';

const bip38 = new BIP38(Bitcoin, 'mainnet');

// Owner: an intermediate code, optionally with a lot (100000-999999) and sequence (0-4095)
const intermediate = await BIP38.intermediateCode('TestingOneTwoThree', { lot: 199999, sequence: 1 });

// Anyone with the code: a new encrypted key and its confirmation code
const created = bip38.createNewEncryptedWIF(intermediate, 'wif-compressed');
// { encryptedWIF: '6PoH...', confirmationCode: 'cfrm38...', publicKey, seed, publicKeyType, address }

// Owner: check the confirmation code, then decrypt
await bip38.confirmCode('TestingOneTwoThree', created.confirmationCode);  // the address
await bip38.decrypt(created.encryptedWIF, 'TestingOneTwoThree', { detail: true });
```

More examples, one for each mode, are in [examples](https://github.com/hdwallet-io/hdwallet.js/tree/master/packages/bip38/examples).

### Other cryptocurrencies and networks

Pass any cryptocurrency class of `@hdwallet/core` that supports BIP38 (its `SUPPORT_BIP38` is true) and one of its networks:

```ts
import { Litecoin, Bismuth } from '@hdwallet/core/cryptocurrencies';

new BIP38(Litecoin, 'mainnet');
new BIP38(Bismuth, 'testnet');
```

Cryptocurrencies without BIP38, such as Ethereum or Solana, throw a `CryptocurrencyError`.

## API

| Method | Returns |
|---|---|
| `new BIP38(cryptocurrency, network = 'mainnet')` | |
| `BIP38.intermediateCode(passphrase, { lot, sequence, ownerSalt })` | `Promise<string>` |
| `bip38.encrypt(wif, passphrase, { network })` | `Promise<string>` |
| `bip38.createNewEncryptedWIF(intermediate, wifType = 'wif', { seed, network })` | `{ encryptedWIF, confirmationCode, publicKey, seed, publicKeyType, address }` |
| `bip38.confirmCode(passphrase, confirmationCode, { network, detail })` | `Promise<string>`, or the full result with `detail: true` |
| `bip38.decrypt(encryptedWIF, passphrase, { network, detail })` | `Promise<string>`, or the full result with `detail: true` |

BIP38 runs scrypt with N=16384, r=8, p=8 on the passphrase, which takes about a second. So `intermediateCode`, `encrypt`, `confirmCode` and `decrypt` are async and do not freeze a browser page while they work. Each also takes an `onProgress` callback with a value from 0 to 1:

```ts
await bip38.decrypt(encryptedWIF, passphrase, { onProgress: (progress) => console.log(`${Math.round(progress * 100)}%`) });
```

For scripts, each has a blocking variant with the same arguments: `intermediateCodeSync`, `encryptSync`, `confirmCodeSync` and `decryptSync`. `createNewEncryptedWIF` needs no passphrase, so it is always synchronous.

Errors are subclasses of `BIP38Error`: `PassphraseError` (wrong passphrase, invalid intermediate code), `WIFError`, `NetworkError` and `CryptocurrencyError`.

## Development

This package lives in the [hdwallet.js](https://github.com/hdwallet-io/hdwallet.js) repository, as an npm workspace next to `@hdwallet/core`, and is released with it under the same version (see the [CHANGELOG](https://github.com/hdwallet-io/hdwallet.js/blob/master/CHANGELOG.md)). From the repository root:

```sh
npm ci
npm run test:bip38
npm run build:bip38
```

The tests run against the core sources of the repository, so a change to core is tested here too.

## License

Distributed under the [MIT](https://github.com/hdwallet-io/hdwallet.js/blob/master/packages/bip38/LICENSE) license. See ``LICENSE`` for more information.
