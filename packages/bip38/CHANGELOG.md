# Changelog

## [1.0.0-beta.1](https://github.com/hdwallet-io/hdwallet.js/tree/bip38-1.0.0-beta.1/packages/bip38) (unreleased)

**New Additions:**

- Add: BIP38 encrypt & decrypt of Wallet Import Format (WIF) keys, without EC multiply
- Add: EC multiply, with intermediate codes (with or without lot & sequence), new encrypted WIFs & confirmation codes
- Add: every cryptocurrency of `@hdwallet/core` that supports BIP38, on each of its networks
- Add: async methods that keep browsers responsive, with progress callbacks, and blocking `*Sync` variants
- Add: tests with the python-bip38 v1.5.1 vectors, including Bismuth, and examples of each mode
