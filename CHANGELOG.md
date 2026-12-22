# Changelog

## [1.0.0](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0) (2026-12-22)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.14...1.0.0)

The first stable release, with everything of python-hdwallet v3.8.0.

**New Cryptocurrencies:**

| Name                                                 | Symbol | Coin Type | Networks  |
|:-----------------------------------------------------|:------:|:---------:|:---------:|
| [Internet-Computer](https://internetcomputer.org)    |  ICP   |    223    | `mainnet` |
| [Polkadot](https://polkadot.com)                     |  DOT   |    354    | `mainnet` |
| [Triangles](https://github.com/SamiAhmed7777/tri7)   |  TRI   |   2223    | `mainnet` |

**New Additions:**

- Add: Internet-Computer cryptocurrency with the `account-id` (default, as Trust Wallet and exchanges show it) and `principal` addresses
- Add: Polkadot cryptocurrency for Ed25519 accounts, with SS58 addresses on any network format (`0` Polkadot, `2` Kusama, `42` Substrate); Sr25519 (the Polkadot.js default) is not supported yet. @itsm3abena
- Add: Triangles cryptocurrency with SLIP-0044 coin type 2223. @SamiAhmed7777
- Add: LNURL-Auth (LUD-05) linking key derivation. @itsm3abena
- Add: SegWit addresses, message prefix and testnet to Mazacoin. @SamiAhmed7777
- Add: `legacy` option of Electrum-V2 (`ElectrumV2Mnemonic`, `ElectrumV2Seed` and `HDWallet`), which opens mnemonics made by 1.0.0-beta.14 and earlier with their old normalization
- Add: Polkadot to the Trust Wallet client, and tests of all cryptocurrencies against python-hdwallet v3.8.0

**Fix Bugs:**

- Fix: Electrum-V2 mnemonics and passphrases are normalized like Electrum's `normalize_text` (lower case, accents removed, no spaces between CJK characters), so mnemonics with accents or CJK words give the same seed as Electrum. Some Spanish and Chinese mnemonics made by earlier versions are no longer valid; open them with `legacy: true`. @mounirrquiba
- Fix: Electrum-V2 mnemonics that are also valid BIP39 mnemonics are accepted, like Electrum does; they are still never generated. @gtsmmst
- Fix: `BIP39Seed.fromMnemonic` hashes the NFKD-normalized mnemonic, as BIP39 requires. @mounirrquiba
- Fix: BIP32 rejects the invalid extended keys of test vector 5. @mounirrquiba
- Fix: Bech32 and SegWit address decoding raises an error for invalid addresses, and P2WPKH & P2WSH decoding checks the witness version and program length. @gtsmmst @mounirrquiba

**Enhancements:**

- Update: documentation cryptocurrencies table, generated from the library like python-hdwallet's

## [1.0.0-beta.14](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.14) (2026-12-14)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.13...1.0.0-beta.14)

**New Additions:**

- Add: [@hdwallet/bip38](https://github.com/hdwallet-io/hdwallet.js/tree/master/packages/bip38) package, a TypeScript port of python-bip38, released with `@hdwallet/core` under the same version
  - BIP38 encrypt & decrypt of Wallet Import Format (WIF) keys, without EC multiply
  - EC multiply, with intermediate codes (with or without lot & sequence), new encrypted WIFs & confirmation codes
  - Every cryptocurrency of `@hdwallet/core` that supports BIP38, on each of its networks
  - Async methods that keep browsers responsive, with progress callbacks, and blocking `*Sync` variants
  - Tests with the python-bip38 v1.5.1 vectors, including Bismuth, and examples of each mode

## [1.0.0-beta.13](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.13) (2026-12-12)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.12...1.0.0-beta.13)

**New Additions:**

- Add: native Node.js ES module support, so `import` works in Node.js and not only in bundlers & CommonJS
- Add: tests of all cryptocurrencies against python-hdwallet v3.7.0 addresses, coin types & paths

**Fix Bugs:**

- Fix: Neutron coin type, which was missing, so Neutron used `m/44'/undefined'/0'/0/0` and a wrong address
- Fix: Pi-Network address types, which made every Pi-Network address fail
- Fix: Base coin type into its own SLIP-44 entry, instead of the Arbitrum one with the same value

**Enhancements:**

- Drop: online web app, moved into [hdwallet-online](https://github.com/hdwallet-io/hdwallet-online)

## [1.0.0-beta.12](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.12) (2026-12-11)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.11...1.0.0-beta.12)

**New Cryptocurrencies:**

| Name                                | Symbol | Coin Type |       Networks       |
|:------------------------------------|:------:|:---------:|:--------------------:|
| [Bismuth](https://bismuthcoin.org)  |  BIS   |    209    | `mainnet`, `testnet` |
| [The-Open-Network](https://ton.org) |  TON   |    607    | `mainnet`, `testnet` |

**New Additions:**

- Add: CashAddr addresses for Bitcoin Cash, Bitcoin-Cash-SLP & eCash (`bitcoincash:q...`), with a spec-compliant CashAddr codec
- Add: CashTokens token-aware CashAddr addresses for Bitcoin Cash, with `addressType: 'token'` (`bitcoincash:z...`). @hantyrram
- Add: Bismuth cryptocurrency with `Bis1` mainnet & `tBis` testnet P2PKH addresses. @alias-bitsignal
- Add: The-Open-Network cryptocurrency with `v4r2` & `v5r1` wallet addresses, bounceable and non-bounceable, on mainnet & testnet. @itsm3abena
- Add: Trust Wallet client example, which generates the Trust Wallet The-Open-Network wallet (`clients/trust-wallet.ts`)
- Add: Algorand HD test. @axiom90
- Add: tests of base58, hashes, extended keys, exceptions, symbols, Stellar SEP-0005 vectors, derivation depth and hardened derivation from an xpublic key

**Enhancements:**

- Change: Bitcoin Cash & Bitcoin-Cash-SLP default address into CashAddr, the same as python-hdwallet
- Change: Bitcoin Cash, Bitcoin-Cash-SLP & eCash dumps keys like python-hdwallet (`std-bitcoincash`, `token-bitcoincash`, ...)
- Change: CI into separate tests & publish workflows; releases are published to npm with Trusted Publishing & provenance, and to GitHub with the same `dist` files
- Update: tests on Node.js 22, 24 & 26 (Node.js 20 is end-of-life)
- Update: documentation examples, links & tables. @itsm3abena
- Update: README donation section
- Drop: SegWit address types of Bitcoin Cash, Bitcoin-Cash-SLP & eCash, which have no SegWit
- Drop: unused `useDefaultPath` option of HDWallet

**Fix Bugs:**

- Fix: invalid Stellar addresses, which were encoded with the secret seed version byte (`S...`) instead of the account ID one (`G...`)
- Fix: derivations deeper than 255, which serialized their extended keys as `null`; they now throw `DerivationError`
- Fix: Nano address decode, which accepts the legacy `xrb_` prefix and rejects nonzero padding bits. @dhyabi2
- Fix: random BIP39 mnemonic language test, which failed when a mnemonic was valid in more than one wordlist
- Fix: extended key tests, which passed `strict` as the `encoded` argument

**Dependencies:**

- Update: `@noble/curves` 1.9.7, `@noble/hashes` 1.8.2 & `tslib` 2.9.1 packages
- Update: `cbor2` 2.4.0 package, pinned since newer versions can't be bundled into `dist` by Rollup 2
- Update: `rollup` 2.80.0, `ts-jest` 29.4.15, `typedoc` 0.28.20 & `tsx` dev packages

## [1.0.0-beta.11](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.11) (2025-10-30)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.10...1.0.0-beta.11)

**New Additions:**

- Add: unit-tests and documentations

**Enhancements:**

- Modify: `getDump` passphrase for Electrum v1/v2 & Monero HDs
- Update: all blake2b implementation doc strings
- Drop: `make.bat` & `Makefile` docs builder commands
- Drop: `sphinx-click` extension from docs

**Fix Bugs:**

- Fix: typo error of wif-type in HDWallet class
- Fix: ArrayBufferLike issue of BIP32HD & AlgorandHD

## [1.0.0-beta.10](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.10) (2025-08-03)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.9...1.0.0-beta.10)

**New Additions:**

- Add: cryptocurrency symbol values

**Fix Bugs:**

- Fix: SLIP-0044 import issue

## [1.0.0-beta.9](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.9) (2025-08-03)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.8...1.0.0-beta.9)

**Enhancements:**

- Remove: Coin-Type handling in `BIP44Derivation` cleanup

**Fix Bugs:**

- Fix: `fromDerivation`, `updateDerivation` & `cleanDerivation` funcs of HD implementation

## [1.0.0-beta.8](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.8) (2025-08-02)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.7...1.0.0-beta.8)

**New Cryptocurrencies:**

| Name                     | Symbol | Coin Type | Networks  |
|:-------------------------|:------:|:---------:|:---------:|
| [Base](https://base.org) |  BASE  |    60     | `mainnet` |

**New Additions:**

- Add: Algorand foundation xHD (AlgorandHD) implementation

**Enhancements:**

- Modify: BIP32 HD to accept custom ECC on HDWallet class
- Change: default Algorand cryptocurrency ECC to `Kholaw-Ed25519`
- Update: retrieve ECC name from HD class in HDWallet

**Fix Bugs:**

- Fix: Wallet Import Format (WIF) default value in `BIP32HD`

## [1.0.0-beta.7](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.7) (2025-07-21)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.6...1.0.0-beta.7)

**Improvements:**

- Drop: `checksome` param in MoneroMnemonic `fromWords` func

**Fix Bugs:**

- Fix: serialize issue for Cardano extended private-key
- Fix: `Ergo` & `Monero` address network name
- Fix: CardanoHD `from_seed` bytes & `parentFingerprint` issue

## [1.0.0-beta.6](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.6) (2025-07-18)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.5...1.0.0-beta.6)

**Enhancements:**

- Add: default address setup based on HDs in hdwallet.ts
- Update: Solana default derivation path to `m/44'/${Solana.COIN_TYPE}'/0'/0'`
- Modify: return type of `getDumps` to `any` in hdwallet.ts

## [1.0.0-beta.5](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.5) (2025-07-09)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.4...1.0.0-beta.5)

**Enhancements:**

- Update: separate import to reduce bundle size of @taichunmin/crc package by @taichunmin

**Fix Bugs:**

- Fix: Monero HD get network name issue

**Closed Pull-requests:**

- [[#2](https://github.com/hdwallet-io/hdwallet.js/pull/2)] Update @taichunmin/crc

## [1.0.0-beta.4](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.4) (2025-07-06)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.3...1.0.0-beta.4)

**Improvements:**

- Drop: `Buffer.from` & use `toBuffer` function.

**Fix Bugs:**

- Fix: HDWallet derivation to public type.

## [1.0.0-beta.3](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.3) (2025-07-02)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.2...1.0.0-beta.3)

**Fix Bugs:**

- Fix: network name issue in constructor HDWallet class.

## [1.0.0-beta.2](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.2) (2025-07-02)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.1...1.0.0-beta.2)

**New Additions:**

- Add: `SEMANTICS` for extended keys in all cryptocurrencies.

**Improvements:**

- Modify: drop `getName()` function & changed to `NAME` variable for all networks.
- Add: `chars` param for `generatePassphrase()` function in utils.

## [1.0.0-beta.1](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.1) (2025-06-15)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.0...1.0.0-beta.1)

**New Additions:**

- Add: `dist` on files / package.json

## [1.0.0-beta.0](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.0) (2025-06-12)

**hdwallet.js 1.0.0-beta.0** is the project’s first public beta release. This milestone marks the initial feature-complete implementation and opens the library to broader testing and feedback.
