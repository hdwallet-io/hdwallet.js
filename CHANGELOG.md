# Changelog

## [1.2.3](https://github.com/hdwallet-io/hdwallet.js/tree/1.2.3) (2027-01-01)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.2.2...1.2.3)

**Enhancements:**

- Update: `BIP38` in the README and docs features table and the cryptocurrencies table links to [bip38.js](https://github.com/hdwallet-io/bip38.js), and the Others features are in alphabetical order. [@meherett](https://github.com/meherett)

**Fix Bugs:**

- Fix: Ethereum and XinFin address decode reject non-hexadecimal characters, so values like `0x` + 40 `g` or `!` with a matching EIP-55 checksum case are no longer accepted as addresses, like python-hdwallet v3.9.3 ([GHSA-34mm-p2q9-7cqf](https://github.com/hdwallet-io/python-hdwallet/security/advisories/GHSA-34mm-p2q9-7cqf)). [@Tenguu0](https://github.com/Tenguu0) [@meherett](https://github.com/meherett)
- Fix: Near and Icon address decode reject non-hexadecimal characters and whitespace; before, invalid characters were silently turned into bytes ([python-hdwallet#170](https://github.com/hdwallet-io/python-hdwallet/pull/170)). [@itzzdev09](https://github.com/itzzdev09) [@meherett](https://github.com/meherett)
- Fix: Shentu addresses use the `shentu` prefix the chain has required since 2023 (was `certik`) ([python-hdwallet#169](https://github.com/hdwallet-io/python-hdwallet/pull/169)). [@takinanton](https://github.com/takinanton)
- Fix: Artax and BitcoinGreen P2SH prefixes, the Bitcore bech32 HRP `btx`, the Divi testnet address and WIF prefixes, and the Digitalcoin xpub version `0x0488b21e` match each node's `chainparams.cpp`; Digitalcoin xpubs from earlier versions must be exported again ([python-hdwallet#172](https://github.com/hdwallet-io/python-hdwallet/pull/172)). [@takinanton](https://github.com/takinanton)

## [1.2.2](https://github.com/hdwallet-io/hdwallet.js/tree/1.2.2) (2026-12-30)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.2.1...1.2.2)

**Fix Bugs:**

- Fix: Algorand derives the child private key on non-hardened levels too, like python-hdwallet v3.9.2, so on paths like the default `m/44'/283'/0'/0/0` the private key and xprv control the shown address; earlier versions returned the parent's private key there (addresses are unchanged). Private Algorand keys stop at 19 levels; watch-only wallets reach 255 ([GHSA-8v8r-m8hc-v4cw](https://github.com/hdwallet-io/python-hdwallet/security/advisories/GHSA-8v8r-m8hc-v4cw)). [@amir-benamor](https://github.com/amir-benamor) [@meherett](https://github.com/meherett)
- Fix: Sui and Aptos address decode reject non-hexadecimal characters, so values like `0x` + 64 `z` or `0xzz` are no longer accepted as addresses; short Aptos forms like `0x1` still decode ([GHSA-93qx-v956-p8vx](https://github.com/hdwallet-io/python-hdwallet/security/advisories/GHSA-93qx-v956-p8vx)). [@amir-benamor](https://github.com/amir-benamor) [@meherett](https://github.com/meherett)
- Fix: Ravencoin, Evrmore and Foxdcoin testnets use the testnet `tprv`/`tpub` extended key versions, and Ravencoin testnet the testnet WIF prefix `0xef`; testnet keys of earlier versions can still be read with `network: 'mainnet'` ([python-hdwallet#167](https://github.com/hdwallet-io/python-hdwallet/pull/167)). [@takinanton](https://github.com/takinanton)

## [1.2.1](https://github.com/hdwallet-io/hdwallet.js/tree/1.2.1) (2026-12-28)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.2.0...1.2.1)

**Enhancements:**

- Update: Solana default HD is `BIP32` (was `BIP44`), like python-hdwallet v3.9.1; the default path `m/44'/501'/0'/0'` and addresses are unchanged. [@meherett](https://github.com/meherett)

**Fix Bugs:**

- Fix: Nano default HD is `BIP32` with path `m/44'/165'/0'`, the path Nano wallets (Ledger, Nault, Natrium) use (was `BIP44` with `m/44'/165'/0'/0/0`). Pass `m/44'/165'/0'/0/0` explicitly to reach the account of earlier versions (#6). [@dhyabi2](https://github.com/dhyabi2) [@meherett](https://github.com/meherett)
- Fix: Aptos addresses keep their leading zeros, so every address is `0x` + 64 hex characters as AIP-40 and the official SDK require; short addresses of earlier versions still decode ([python-hdwallet#164](https://github.com/hdwallet-io/python-hdwallet/pull/164)). [@gtsmmst](https://github.com/gtsmmst)
- Fix: derivation paths reject indexes outside `0` to `2^31 - 1` and malformed segments such as `m////0`, `m/m/0` or `0'1` with `DerivationError`, so `m/0/2147483648` no longer silently derives the hardened child `m/0/0'` ([python-hdwallet#166](https://github.com/hdwallet-io/python-hdwallet/pull/166)). [@Paramveersingh-S](https://github.com/Paramveersingh-S)

**Closed issues:**

- [[#6](https://github.com/hdwallet-io/hdwallet.js/issues/6)] Nano: default derivation path m/44'/165'/0'/0/0 does not match Nano wallets (m/44'/165'/0')

## [1.2.0](https://github.com/hdwallet-io/hdwallet.js/tree/1.2.0) (2026-12-26)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.1.0...1.2.0)

**New Additions:**

- Add: SLIP39 (Shamir's Secret-Sharing for Mnemonic Codes) entropy, mnemonic and seed, like python-hdwallet v3.9.0: split a master secret into shares with groups, thresholds and a passphrase, recovered with any threshold of shares and used directly as the BIP32 seed, the same as Trezor ([python-hdwallet#120](https://github.com/hdwallet-io/python-hdwallet/pull/120)). [@pjkundert](https://github.com/pjkundert) [@meherett](https://github.com/meherett)
- Add: `SLIP39Mnemonic.fromBIP39` and `SLIP39Mnemonic.toBIP39` to back up a BIP39 mnemonic as SLIP39 shares and recover the same words. [@meherett](https://github.com/meherett)
- Add: SLIP39 to the 214 BIP32 cryptocurrencies, and SLIP39 options in `HDWallet` (`fromEntropy`, `fromMnemonic` and `fromSeed` with the wallet passphrase). [@meherett](https://github.com/meherett)
- Add: `src/libs/shamir.ts`, a TypeScript port of Trezor's `shamir-mnemonic` 0.3.0, tested with all 45 Trezor test vectors. [@meherett](https://github.com/meherett)
- Add: SLIP39 docs and examples, the same as python-hdwallet, and the `slip39` and `shamir` npm keywords. [@meherett](https://github.com/meherett)

## [1.1.0](https://github.com/hdwallet-io/hdwallet.js/tree/1.1.0) (2026-12-24)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0...1.1.0)

**New Additions:**

- Add: `isValid` of every seed class (`BIP39Seed`, `CardanoSeed`, `MoneroSeed`, ...), like python-hdwallet. [@meherett](https://github.com/meherett)
- Add: browser builds (`dist/`) are tested in CI, ESM and UMD. [@meherett](https://github.com/meherett)

**Enhancements:**

- Update: Triangles supports BIP38, like python-hdwallet v3.8.1. [@meherett](https://github.com/meherett)
- Update: `MoneroHD` defaults to the mainnet network, like python-hdwallet. [@meherett](https://github.com/meherett)
- Change: move `@hdwallet/bip38` into its own repository, [bip38.js](https://github.com/hdwallet-io/bip38.js), with its own version and releases; hdwallet.js publishes `@hdwallet/core` only. [@meherett](https://github.com/meherett)
- Update: release notes mention contributors as plain `@username`, which GitHub links by itself. [@meherett](https://github.com/meherett)
- Update: supported cryptocurrencies link to `https://hdwallet.io/#cryptocurrencies` in the README & documentation. [@meherett](https://github.com/meherett)
- Drop: the "still under development and not ready for production use" note from the README, as 1.0.0 is stable. [@meherett](https://github.com/meherett)
- Drop: the `@hdwallet/bip38` note from the README. [@meherett](https://github.com/meherett)
- Update: Node.js 22 or later in `engines` and a Node.js version badge in the README, like bip38.js; the tests run on Node.js 22, 24 and 26. [@meherett](https://github.com/meherett)

**Fix Bugs:**

- Fix: P2TR (Taproot) addresses of public keys whose x coordinate starts with a zero byte, which lost that byte, and `BIP32HD` uses the witness version of the address type, so P2TR gives a `bc1p` address. P2TR addresses made by 1.0.0 and earlier should be compared with this version (GHSA-66v6-5xph-wcp5 of python-hdwallet). [@marco8154](https://github.com/marco8154) [@meherett](https://github.com/meherett)
- Fix: Ethereum address decode enforces the lower case letters of the EIP-55 checksum too (GHSA-hpg3-2g87-c3rf of python-hdwallet). [@oxihash](https://github.com/oxihash) [@meherett](https://github.com/meherett)
- Fix: Ed25519 public keys and points must be canonical, not of small order and in the prime-order subgroup; other keys (e.g. Sr25519) now raise an error (GHSA-qrmp-pv6x-chv5 of python-hdwallet). [@arpitjain099](https://github.com/arpitjain099) [@meherett](https://github.com/meherett)
- Fix: `generatePassphrase` picks every character with the same probability (was biased by `byte % length`). [@RahilSahu](https://github.com/RahilSahu) [@meherett](https://github.com/meherett)
- Fix: WIF decode verifies the checksum, so a mistyped WIF throws `WIFError` instead of importing another private key, and the compressed suffix must be `0x01`. [@marco8154](https://github.com/marco8154)
- Fix: Dogecoin mainnet WIF prefix is `0x9e` (was `0xf1`, the testnet prefix) and Namecoin WIF prefix is `0xb4` (was `0x80`); WIFs of earlier versions are still read with the `testnet` network (Dogecoin) or as Bitcoin (Namecoin). [@ahmetenesdur](https://github.com/ahmetenesdur)
- Fix: Qtum SegWit addresses use the `qc` / `tq` prefix (were invalid `qc11...` / `tq11...` addresses). [@ahmetenesdur](https://github.com/ahmetenesdur)
- Fix: Electrum-V2 `segwit` mode uses compressed public keys by default, like Electrum, so its addresses match Electrum's; pass `publicKeyType: 'uncompressed'` for the addresses of earlier versions. [@marco8154](https://github.com/marco8154)
- Fix: SLIP-0010 nist256p1 derivation retries with `0x01 || I_R || index` when a child key is invalid, instead of silently skipping the level; secp256k1 throws `DerivationError` for such an index. [@marco8154](https://github.com/marco8154)
- Fix: a reused `HDWallet` or BIP32 HD no longer mixes the keys of the previous wallet into the next one, and imported non-root extended keys keep their depth, index and parent fingerprint after `cleanDerivation`. [@marco8154](https://github.com/marco8154)
- Fix: `fromXPrivateKey` and `fromXPublicKey` of `HDWallet` accept hex extended keys with `encoded: false`. [@marco8154](https://github.com/marco8154)
- Fix: Monero checksum word of German, Japanese, Russian and Spanish mnemonics matches the Monero wallet, and 15 cut-off German words are corrected (e.g. `Anba` -> `Anbau`). German and Japanese 13 and 25 word mnemonics made by earlier versions can have another checksum word. [@marco8154](https://github.com/marco8154)
- Fix: Monero integrated addresses decode, and `MoneroHD.getSubAddress` requires both `minor` and `major`. [@marco8154](https://github.com/marco8154)
- Fix: the Base32 decode of Filecoin, Algorand, Nano, Stellar and Internet-Computer addresses rejects non-canonical (mistyped) addresses. [@gtsmmst](https://github.com/gtsmmst)
- Fix: `INFO` of every cryptocurrency (`SOURCE_CODE`, `WHITEPAPER`, `WEBSITES`) was empty, overwritten by class field initializers, and `WEBSITES` is an array again. [@meherett](https://github.com/meherett)
- Fix: UMD build name in the README & installation docs (`hdwallet.umd.min.js`, was `hdwallet.udm.min.js`). [@meherett](https://github.com/meherett)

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

- Add: Internet-Computer cryptocurrency with the `account-id` (default, as Trust Wallet and exchanges show it) and `principal` addresses. [@meherett](https://github.com/meherett)
- Add: Polkadot cryptocurrency for Ed25519 accounts, with SS58 addresses on any network format (`0` Polkadot, `2` Kusama, `42` Substrate); Sr25519 (the Polkadot.js default) is not supported yet. [@itsm3abena](https://github.com/itsm3abena)
- Add: Triangles cryptocurrency with SLIP-0044 coin type 2223. [@SamiAhmed7777](https://github.com/SamiAhmed7777)
- Add: LNURL-Auth (LUD-05) linking key derivation. [@itsm3abena](https://github.com/itsm3abena)
- Add: SegWit addresses, message prefix and testnet to Mazacoin. [@SamiAhmed7777](https://github.com/SamiAhmed7777)
- Add: `legacy` option of Electrum-V2 (`ElectrumV2Mnemonic`, `ElectrumV2Seed` and `HDWallet`), which opens mnemonics made by 1.0.0-beta.14 and earlier with their old normalization. [@meherett](https://github.com/meherett)
- Add: Polkadot to the Trust Wallet client, and tests of all cryptocurrencies against python-hdwallet v3.8.0. [@meherett](https://github.com/meherett)

**Fix Bugs:**

- Fix: Electrum-V2 mnemonics and passphrases are normalized like Electrum's `normalize_text` (lower case, accents removed, no spaces between CJK characters), so mnemonics with accents or CJK words give the same seed as Electrum. Some Spanish and Chinese mnemonics made by earlier versions are no longer valid; open them with `legacy: true`. [@mounirrquiba](https://github.com/mounirrquiba)
- Fix: Electrum-V2 mnemonics that are also valid BIP39 mnemonics are accepted, like Electrum does; they are still never generated. [@gtsmmst](https://github.com/gtsmmst)
- Fix: `BIP39Seed.fromMnemonic` hashes the NFKD-normalized mnemonic, as BIP39 requires. [@mounirrquiba](https://github.com/mounirrquiba)
- Fix: BIP32 rejects the invalid extended keys of test vector 5. [@mounirrquiba](https://github.com/mounirrquiba)
- Fix: Bech32 and SegWit address decoding raises an error for invalid addresses, and P2WPKH & P2WSH decoding checks the witness version and program length. [@gtsmmst](https://github.com/gtsmmst) [@mounirrquiba](https://github.com/mounirrquiba)

**Enhancements:**

- Update: documentation cryptocurrencies table, generated from the library like python-hdwallet's. [@meherett](https://github.com/meherett)

## [1.0.0-beta.14](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.14) (2026-12-14)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.13...1.0.0-beta.14)

**New Additions:**

- Add: [@hdwallet/bip38](https://github.com/hdwallet-io/hdwallet.js/tree/master/packages/bip38) package, a TypeScript port of python-bip38, released with `@hdwallet/core` under the same version. [@meherett](https://github.com/meherett)
  - BIP38 encrypt & decrypt of Wallet Import Format (WIF) keys, without EC multiply
  - EC multiply, with intermediate codes (with or without lot & sequence), new encrypted WIFs & confirmation codes
  - Every cryptocurrency of `@hdwallet/core` that supports BIP38, on each of its networks
  - Async methods that keep browsers responsive, with progress callbacks, and blocking `*Sync` variants
  - Tests with the python-bip38 v1.5.1 vectors, including Bismuth, and examples of each mode

## [1.0.0-beta.13](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.13) (2026-12-12)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.12...1.0.0-beta.13)

**New Additions:**

- Add: native Node.js ES module support, so `import` works in Node.js and not only in bundlers & CommonJS. [@meherett](https://github.com/meherett)
- Add: tests of all cryptocurrencies against python-hdwallet v3.7.0 addresses, coin types & paths. [@meherett](https://github.com/meherett)

**Fix Bugs:**

- Fix: Neutron coin type, which was missing, so Neutron used `m/44'/undefined'/0'/0/0` and a wrong address. [@meherett](https://github.com/meherett)
- Fix: Pi-Network address types, which made every Pi-Network address fail. [@meherett](https://github.com/meherett)
- Fix: Base coin type into its own SLIP-44 entry, instead of the Arbitrum one with the same value. [@meherett](https://github.com/meherett)

**Enhancements:**

- Drop: online web app, moved into [hdwallet-online](https://github.com/hdwallet-io/hdwallet-online). [@meherett](https://github.com/meherett)

## [1.0.0-beta.12](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.12) (2026-12-11)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.11...1.0.0-beta.12)

**New Cryptocurrencies:**

| Name                                | Symbol | Coin Type |       Networks       |
|:------------------------------------|:------:|:---------:|:--------------------:|
| [Bismuth](https://bismuthcoin.org)  |  BIS   |    209    | `mainnet`, `testnet` |
| [The-Open-Network](https://ton.org) |  TON   |    607    | `mainnet`, `testnet` |

**New Additions:**

- Add: CashAddr addresses for Bitcoin Cash, Bitcoin-Cash-SLP & eCash (`bitcoincash:q...`), with a spec-compliant CashAddr codec. [@meherett](https://github.com/meherett)
- Add: CashTokens token-aware CashAddr addresses for Bitcoin Cash, with `addressType: 'token'` (`bitcoincash:z...`). [@hantyrram](https://github.com/hantyrram)
- Add: Bismuth cryptocurrency with `Bis1` mainnet & `tBis` testnet P2PKH addresses. [@alias-bitsignal](https://github.com/alias-bitsignal)
- Add: The-Open-Network cryptocurrency with `v4r2` & `v5r1` wallet addresses, bounceable and non-bounceable, on mainnet & testnet. [@itsm3abena](https://github.com/itsm3abena)
- Add: Trust Wallet client example, which generates the Trust Wallet The-Open-Network wallet (`clients/trust-wallet.ts`). [@meherett](https://github.com/meherett)
- Add: Algorand HD test. [@axiom90](https://github.com/axiom90)
- Add: tests of base58, hashes, extended keys, exceptions, symbols, Stellar SEP-0005 vectors, derivation depth and hardened derivation from an xpublic key. [@meherett](https://github.com/meherett)

**Enhancements:**

- Change: Bitcoin Cash & Bitcoin-Cash-SLP default address into CashAddr, the same as python-hdwallet. [@meherett](https://github.com/meherett)
- Change: Bitcoin Cash, Bitcoin-Cash-SLP & eCash dumps keys like python-hdwallet (`std-bitcoincash`, `token-bitcoincash`, ...). [@meherett](https://github.com/meherett)
- Change: CI into separate tests & publish workflows; releases are published to npm with Trusted Publishing & provenance, and to GitHub with the same `dist` files. [@meherett](https://github.com/meherett)
- Update: tests on Node.js 22, 24 & 26 (Node.js 20 is end-of-life). [@meherett](https://github.com/meherett)
- Update: documentation examples, links & tables. [@itsm3abena](https://github.com/itsm3abena)
- Update: README donation section. [@meherett](https://github.com/meherett)
- Drop: SegWit address types of Bitcoin Cash, Bitcoin-Cash-SLP & eCash, which have no SegWit. [@meherett](https://github.com/meherett)
- Drop: unused `useDefaultPath` option of HDWallet. [@meherett](https://github.com/meherett)

**Fix Bugs:**

- Fix: invalid Stellar addresses, which were encoded with the secret seed version byte (`S...`) instead of the account ID one (`G...`). [@meherett](https://github.com/meherett)
- Fix: derivations deeper than 255, which serialized their extended keys as `null`; they now throw `DerivationError`. [@meherett](https://github.com/meherett)
- Fix: Nano address decode, which accepts the legacy `xrb_` prefix and rejects nonzero padding bits. [@dhyabi2](https://github.com/dhyabi2)
- Fix: random BIP39 mnemonic language test, which failed when a mnemonic was valid in more than one wordlist. [@meherett](https://github.com/meherett)
- Fix: extended key tests, which passed `strict` as the `encoded` argument. [@meherett](https://github.com/meherett)

**Dependencies:**

- Update: `@noble/curves` 1.9.7, `@noble/hashes` 1.8.2 & `tslib` 2.9.1 packages. [@meherett](https://github.com/meherett)
- Update: `cbor2` 2.4.0 package, pinned since newer versions can't be bundled into `dist` by Rollup 2. [@meherett](https://github.com/meherett)
- Update: `rollup` 2.80.0, `ts-jest` 29.4.15, `typedoc` 0.28.20 & `tsx` dev packages. [@meherett](https://github.com/meherett)

## [1.0.0-beta.11](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.11) (2025-10-30)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.10...1.0.0-beta.11)

**New Additions:**

- Add: unit-tests and documentations. [@axiom90](https://github.com/axiom90) [@itsm3abena](https://github.com/itsm3abena)

**Enhancements:**

- Modify: `getDump` passphrase for Electrum v1/v2 & Monero HDs. [@meherett](https://github.com/meherett)
- Update: all blake2b implementation doc strings. [@meherett](https://github.com/meherett)
- Drop: `make.bat` & `Makefile` docs builder commands. [@meherett](https://github.com/meherett)
- Drop: `sphinx-click` extension from docs. [@meherett](https://github.com/meherett)

**Fix Bugs:**

- Fix: typo error of wif-type in HDWallet class. [@meherett](https://github.com/meherett)
- Fix: ArrayBufferLike issue of BIP32HD & AlgorandHD. [@meherett](https://github.com/meherett)

## [1.0.0-beta.10](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.10) (2025-08-03)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.9...1.0.0-beta.10)

**New Additions:**

- Add: cryptocurrency symbol values. [@meherett](https://github.com/meherett)

**Fix Bugs:**

- Fix: SLIP-0044 import issue. [@meherett](https://github.com/meherett)

## [1.0.0-beta.9](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.9) (2025-08-03)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.8...1.0.0-beta.9)

**Enhancements:**

- Remove: Coin-Type handling in `BIP44Derivation` cleanup. [@meherett](https://github.com/meherett)

**Fix Bugs:**

- Fix: `fromDerivation`, `updateDerivation` & `cleanDerivation` funcs of HD implementation. [@meherett](https://github.com/meherett)

## [1.0.0-beta.8](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.8) (2025-08-02)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.7...1.0.0-beta.8)

**New Cryptocurrencies:**

| Name                     | Symbol | Coin Type | Networks  |
|:-------------------------|:------:|:---------:|:---------:|
| [Base](https://base.org) |  BASE  |    60     | `mainnet` |

**New Additions:**

- Add: Algorand foundation xHD (AlgorandHD) implementation. [@meherett](https://github.com/meherett)

**Enhancements:**

- Modify: BIP32 HD to accept custom ECC on HDWallet class. [@meherett](https://github.com/meherett)
- Change: default Algorand cryptocurrency ECC to `Kholaw-Ed25519`. [@meherett](https://github.com/meherett)
- Update: retrieve ECC name from HD class in HDWallet. [@meherett](https://github.com/meherett)

**Fix Bugs:**

- Fix: Wallet Import Format (WIF) default value in `BIP32HD`. [@meherett](https://github.com/meherett)

## [1.0.0-beta.7](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.7) (2025-07-21)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.6...1.0.0-beta.7)

**Improvements:**

- Drop: `checksome` param in MoneroMnemonic `fromWords` func. [@meherett](https://github.com/meherett)

**Fix Bugs:**

- Fix: serialize issue for Cardano extended private-key. [@meherett](https://github.com/meherett)
- Fix: `Ergo` & `Monero` address network name. [@meherett](https://github.com/meherett)
- Fix: CardanoHD `from_seed` bytes & `parentFingerprint` issue. [@meherett](https://github.com/meherett)

## [1.0.0-beta.6](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.6) (2025-07-18)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.5...1.0.0-beta.6)

**Enhancements:**

- Add: default address setup based on HDs in hdwallet.ts. [@meherett](https://github.com/meherett)
- Update: Solana default derivation path to `m/44'/${Solana.COIN_TYPE}'/0'/0'`. [@meherett](https://github.com/meherett)
- Modify: return type of `getDumps` to `any` in hdwallet.ts. [@meherett](https://github.com/meherett)

## [1.0.0-beta.5](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.5) (2025-07-09)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.4...1.0.0-beta.5)

**Enhancements:**

- Update: separate import to reduce bundle size of `@taichunmin/crc` package. [@taichunmin](https://github.com/taichunmin)

**Fix Bugs:**

- Fix: Monero HD get network name issue. [@meherett](https://github.com/meherett)

**Closed Pull-requests:**

- [[#2](https://github.com/hdwallet-io/hdwallet.js/pull/2)] Update @taichunmin/crc

## [1.0.0-beta.4](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.4) (2025-07-06)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.3...1.0.0-beta.4)

**Improvements:**

- Drop: `Buffer.from` & use `toBuffer` function. [@meherett](https://github.com/meherett)

**Fix Bugs:**

- Fix: HDWallet derivation to public type. [@meherett](https://github.com/meherett)

## [1.0.0-beta.3](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.3) (2025-07-02)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.2...1.0.0-beta.3)

**Fix Bugs:**

- Fix: network name issue in constructor HDWallet class. [@meherett](https://github.com/meherett)

## [1.0.0-beta.2](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.2) (2025-07-02)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.1...1.0.0-beta.2)

**New Additions:**

- Add: `SEMANTICS` for extended keys in all cryptocurrencies. [@meherett](https://github.com/meherett)

**Improvements:**

- Modify: drop `getName()` function & changed to `NAME` variable for all networks. [@meherett](https://github.com/meherett)
- Add: `chars` param for `generatePassphrase()` function in utils. [@meherett](https://github.com/meherett)

## [1.0.0-beta.1](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.1) (2025-06-15)

[Full Changelog](https://github.com/hdwallet-io/hdwallet.js/compare/1.0.0-beta.0...1.0.0-beta.1)

**New Additions:**

- Add: `dist` on files / package.json. [@meherett](https://github.com/meherett)

## [1.0.0-beta.0](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.0) (2025-06-12)

**hdwallet.js 1.0.0-beta.0** is the project’s first public beta release. This milestone marks the initial feature-complete implementation and opens the library to broader testing and feedback.
