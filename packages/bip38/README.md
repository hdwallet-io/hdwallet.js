# Bitcoin Improvement Proposal - 0038 / BIP38

> This library is still under development and not ready for production use.

[![Build Status](https://img.shields.io/github/actions/workflow/status/hdwallet-io/hdwallet.js/tests.yml)](https://github.com/hdwallet-io/hdwallet.js/actions/workflows/tests.yml)
[![NPM Version](https://img.shields.io/npm/v/@hdwallet/bip38)](https://www.npmjs.com/package/@hdwallet/bip38)
[![NPM License](https://img.shields.io/npm/l/%40hdwallet%2Fbip38?color=%23000000)](https://www.npmjs.com/package/@hdwallet/bip38)
[![NPM Downloads](https://img.shields.io/npm/d18m/%40hdwallet%2Fbip38)](https://www.npmjs.com/package/@hdwallet/bip38)

A TypeScript library for the implementation of Bitcoin Improvement Proposal - 0038 / (BIP38) protocol.
This library supports both [No EC-multiply](https://github.com/bitcoin/bips/blob/master/bip-0038.mediawiki#encryption-when-ec-multiply-flag-is-not-used) and [EC-multiply](https://github.com/bitcoin/bips/blob/master/bip-0038.mediawiki#encryption-when-ec-multiply-mode-is-used) modes and is compatible with over 150+ cryptocurrencies.
It's specifically tailored for Pay-to-PubKey-Hash (P2PKH) address types.

For more info see the [Passphrase-protected private key - BIP38](https://en.bitcoin.it/wiki/BIP_0038) spec.

It is a port of [python-bip38](https://github.com/hdwallet-io/python-bip38): it passes the same test vectors, and keys made by either library decrypt in the other. Like python-bip38 it stands alone, with its own cryptocurrencies, secp256k1 keys, P2PKH addresses, Base58 and WIF; it only depends on the [@noble](https://paulmillr.com/noble/) cryptography libraries.

## Installation

The easiest way to install `@hdwallet/bip38` is via npm:

```sh
npm install @hdwallet/bip38
```

## Quick Usage

##### no EC multiply:

```ts
import { BIP38 } from '@hdwallet/bip38';
import { Bitcoin as Cryptocurrency } from '@hdwallet/bip38/cryptocurrencies';
import { privateKeyToWIF } from '@hdwallet/bip38/wif';

// Private key
const PRIVATE_KEY: string = 'cbf4b9f70470856bb4f40f80b87edb90865997ffee6df315ab166d713af433a5';
// Passphrase / password
const PASSPHRASE: string = 'bip38';
// Network type
const NETWORK: string = 'mainnet';
// Initialize BIP38 instance
const bip38: BIP38 = new BIP38(Cryptocurrency, NETWORK);
// Wallet Import Format's
const WIFs: string[] = [
  privateKeyToWIF(PRIVATE_KEY, 'wif', Cryptocurrency, NETWORK),  // No compression
  privateKeyToWIF(PRIVATE_KEY, 'wif-compressed', Cryptocurrency, NETWORK)  // Compression
];

async function main(): Promise<void> {
  for (const WIF of WIFs) {

    console.log('WIF:', WIF);

    const encryptedWIF: string = await bip38.encrypt(WIF, PASSPHRASE);
    console.log('BIP38 Encrypted WIF:', encryptedWIF);

    console.log('BIP38 Decrypted:', JSON.stringify(await bip38.decrypt(encryptedWIF, PASSPHRASE, { detail: true }), null, 4));

    console.log('-'.repeat(125));
  }
}

main();
```

<details open>
  <summary>Output</summary><br/>

```shell
WIF: 5KN7MzqK5wt2TP1fQCYyHBtDrXdJuXbUzm4A9rKAteGu3Qi5CVR
BIP38 Encrypted WIF: 6PRVWUbm1BX3fNUTgZoCYj9VLAQzxB9daqVfr4TgbhxegTKoSz9jRDks9a
BIP38 Decrypted: {
    "wif": "5KN7MzqK5wt2TP1fQCYyHBtDrXdJuXbUzm4A9rKAteGu3Qi5CVR",
    "privateKey": "cbf4b9f70470856bb4f40f80b87edb90865997ffee6df315ab166d713af433a5",
    "wifType": "wif",
    "publicKey": "04d2ce831dd06e5c1f5b1121ef34c2af4bcb01b126e309234adbc3561b60c9360ea7f23327b49ba7f10d17fad15f068b8807dbbc9e4ace5d4a0b40264eefaf31a4",
    "publicKeyType": "uncompressed",
    "seed": null,
    "address": "1Jq6MksXQVWzrznvZzxkV6oY57oWXD9TXB",
    "lot": null,
    "sequence": null
}
-----------------------------------------------------------------------------------------------------------------------------
WIF: L44B5gGEpqEDRS9vVPz7QT35jcBG2r3CZwSwQ4fCewXAhAhqGVpP
BIP38 Encrypted WIF: 6PYNKZ1EBitZbP8ctdXG5xkpsFAtgd7c9JQdLCXqbhBRbANSnuUK6PgQdV
BIP38 Decrypted: {
    "wif": "L44B5gGEpqEDRS9vVPz7QT35jcBG2r3CZwSwQ4fCewXAhAhqGVpP",
    "privateKey": "cbf4b9f70470856bb4f40f80b87edb90865997ffee6df315ab166d713af433a5",
    "wifType": "wif-compressed",
    "publicKey": "02d2ce831dd06e5c1f5b1121ef34c2af4bcb01b126e309234adbc3561b60c9360e",
    "publicKeyType": "compressed",
    "seed": null,
    "address": "164MQi977u9GUteHr4EPH27VkkdxmfCvGW",
    "lot": null,
    "sequence": null
}
-----------------------------------------------------------------------------------------------------------------------------
```
</details>

##### EC multiply:

```ts
import { randomBytes } from 'node:crypto';

import { BIP38, WIFType } from '@hdwallet/bip38';
import { Bitcoin as Cryptocurrency } from '@hdwallet/bip38/cryptocurrencies';

// Passphrase / password
const PASSPHRASE: string = 'bip38';
// Network type
const NETWORK: string = 'mainnet';
// Initialize BIP38 instance
const bip38: BIP38 = new BIP38(Cryptocurrency, NETWORK);
// List of owner salt, seed, WIF type, lot and sequence options
const OPTIONS: { ownerSalt: string | Uint8Array; seed: string | Uint8Array; wifType: WIFType; lot?: number; sequence?: number }[] = [
  // Random owner salt & seed, No compression, No lot & sequence
  { ownerSalt: randomBytes(8), seed: randomBytes(24), wifType: 'wif' },
  // Random owner salt & seed, No compression, With lot & sequence
  { ownerSalt: randomBytes(8), seed: randomBytes(24), wifType: 'wif', lot: 863741, sequence: 1 },
  // Random owner salt & seed, Compression, No lot & sequence
  { ownerSalt: randomBytes(8), seed: randomBytes(24), wifType: 'wif-compressed' },
  // Random owner salt & seed, Compression, With lot & sequence
  { ownerSalt: randomBytes(8), seed: randomBytes(24), wifType: 'wif-compressed', lot: 863741, sequence: 1 },
  // With owner salt & seed, No compression, No lot & sequence
  { ownerSalt: '75ed1cdeb254cb38', seed: '99241d58245c883896f80843d2846672d7312e6195ca1a6c', wifType: 'wif' },
  // With owner salt & seed, No compression, With lot & sequence
  { ownerSalt: '75ed1cdeb254cb38', seed: '99241d58245c883896f80843d2846672d7312e6195ca1a6c', wifType: 'wif', lot: 567885, sequence: 1 },
  // With owner salt & seed, Compression, No lot & sequence
  { ownerSalt: '75ed1cdeb254cb38', seed: '99241d58245c883896f80843d2846672d7312e6195ca1a6c', wifType: 'wif-compressed' },
  // With owner salt & seed, Compression, With lot & sequence
  { ownerSalt: '75ed1cdeb254cb38', seed: '99241d58245c883896f80843d2846672d7312e6195ca1a6c', wifType: 'wif-compressed', lot: 369861, sequence: 1 }
];

async function main(): Promise<void> {
  for (const option of OPTIONS) {

    const intermediateCode: string = await BIP38.intermediateCode(PASSPHRASE, {
      ownerSalt: option.ownerSalt, lot: option.lot, sequence: option.sequence
    });
    console.log('Intermediate Code:', intermediateCode);

    const encryptedWIF = bip38.createNewEncryptedWIF(intermediateCode, option.wifType, { seed: option.seed });
    console.log('Encrypted WIF:', JSON.stringify(encryptedWIF, null, 4));

    console.log('Confirm Code:', JSON.stringify(await bip38.confirmCode(PASSPHRASE, encryptedWIF.confirmationCode, { detail: true }), null, 4));

    console.log('BIP38 Decrypted:', JSON.stringify(await bip38.decrypt(encryptedWIF.encryptedWIF, PASSPHRASE, { detail: true }), null, 4));

    console.log('-'.repeat(125));
  }
}

main();
```

<details>
  <summary>Output</summary><br/>

```shell
Intermediate Code: passphraseoGpAZcDicBJiQVYFaeDDvC3icoXPYgxFDeZiFDggWfDpnE1kiSs3EhBJbBhw4w
Encrypted WIF: {
    "encryptedWIF": "6PfUHGkzTjHgZ5DJbT8pvVFtPB1T92XZnWcnxfcZWneLevxVFtQk3N8n4q",
    "confirmationCode": "cfrm38V5fQed3PVw6Ed1ujXRo5uENRfLrjUyjFi7Rx45SMQ85oaM9deFi6X2X6Dh14ozsv1rrUQ",
    "publicKey": "043c13862c0891781c147afeae4b556898f9e86ccf7adfaa1c61b288e8f99bfa54eb94a6127211f004ce6d1b056c331c2a4b7bcdf91de27f2e5e139cd368174adb",
    "seed": "f050a9e951d477ea096366ec73f2172cdfff6eecd085afdc",
    "publicKeyType": "uncompressed",
    "address": "1ArkE5AP5cswCk8Zeq5BgALjL3UGmVsAgP"
}
Confirm Code: {
    "publicKey": "043c13862c0891781c147afeae4b556898f9e86ccf7adfaa1c61b288e8f99bfa54eb94a6127211f004ce6d1b056c331c2a4b7bcdf91de27f2e5e139cd368174adb",
    "publicKeyType": "uncompressed",
    "address": "1ArkE5AP5cswCk8Zeq5BgALjL3UGmVsAgP",
    "lot": null,
    "sequence": null
}
BIP38 Decrypted: {
    "wif": "5KUMuGz9TRiwTNyox8C4VVdExs9ucDkszf26qGCWQbUsY9DtmGq",
    "privateKey": "da261da97f564d437601c0490cc57b81650214df190a56937a813ff93389e2ed",
    "wifType": "wif",
    "publicKey": "043c13862c0891781c147afeae4b556898f9e86ccf7adfaa1c61b288e8f99bfa54eb94a6127211f004ce6d1b056c331c2a4b7bcdf91de27f2e5e139cd368174adb",
    "publicKeyType": "uncompressed",
    "seed": "f050a9e951d477ea096366ec73f2172cdfff6eecd085afdc",
    "address": "1ArkE5AP5cswCk8Zeq5BgALjL3UGmVsAgP",
    "lot": null,
    "sequence": null
}
-----------------------------------------------------------------------------------------------------------------------------
Intermediate Code: passphraseYFis8RGrfkApfJVCDD57x5XSHTyD3pzfw8X5rTmmXXonhDxCqsMfK8T6vg9Rpi
Encrypted WIF: {
    "encryptedWIF": "6PgNr5rW8gY9bd5QNf6viasJrNG3yiJyB2T9hhseiAjQ8eHxjRo3152HWv",
    "confirmationCode": "cfrm38V8chLkxRSdqJnmvKguWXCErVqD8pXrdsYdaXZTpM1Vmya9nVd5WhCy2DECHzyFhHUkZMP",
    "publicKey": "0413347a3ec7ab4e5e0b13b45b4e4bf95d056d5916b8c86c172e8591015e9bdfdaa574b013839a5de16dddcb03fce0e7d9ebce89273cf2d37b61f86d70d741d9a4",
    "seed": "2f22fe867f884ed29e6e55180ee03357d21621f51008a0d6",
    "publicKeyType": "uncompressed",
    "address": "1NVczuyMHAZTZNET94tLKEtdHbsuopcaJn"
}
Confirm Code: {
    "publicKey": "0413347a3ec7ab4e5e0b13b45b4e4bf95d056d5916b8c86c172e8591015e9bdfdaa574b013839a5de16dddcb03fce0e7d9ebce89273cf2d37b61f86d70d741d9a4",
    "publicKeyType": "uncompressed",
    "address": "1NVczuyMHAZTZNET94tLKEtdHbsuopcaJn",
    "lot": 863741,
    "sequence": 1
}
BIP38 Decrypted: {
    "wif": "5JvWQch9HEQ9xj85wWrpS98gFLpNY4dBqxVEQENtoL8tVRMQPRA",
    "privateKey": "91d26c8583a103373112810e0aff7635a529da477d27b522574306bd37770c27",
    "wifType": "wif",
    "publicKey": "0413347a3ec7ab4e5e0b13b45b4e4bf95d056d5916b8c86c172e8591015e9bdfdaa574b013839a5de16dddcb03fce0e7d9ebce89273cf2d37b61f86d70d741d9a4",
    "publicKeyType": "uncompressed",
    "seed": "2f22fe867f884ed29e6e55180ee03357d21621f51008a0d6",
    "address": "1NVczuyMHAZTZNET94tLKEtdHbsuopcaJn",
    "lot": 863741,
    "sequence": 1
}
-----------------------------------------------------------------------------------------------------------------------------
Intermediate Code: passphraseotof4ic3ms2ATfDSCQkUHRsHWFcSATgUrzyomfSxzoTXk4AJQKFwHB4gYL5Rio
Encrypted WIF: {
    "encryptedWIF": "6PnZJxm59oYbVHLjWZd4wDmJfg5t1m7jU3ptjBjwZ7Bwd1xbn3SeQh6mGQ",
    "confirmationCode": "cfrm38VUkmMkbjs9MLXkGsCx4fgdYb96iGwdZB39sqQJrXq9xm1mWN5UKRnnvmjQm4nDB7jRtAW",
    "publicKey": "03a8b6cbbf833fe8190b04ef138757d2321a74a19618d461f15cde5e75da138574",
    "seed": "a10000693ffaab1ce8f287c13468d94903be63d34000d2b9",
    "publicKeyType": "compressed",
    "address": "1QBnFmp2EaaXBRV6zqap8fnpiByjkRPGLH"
}
Confirm Code: {
    "publicKey": "03a8b6cbbf833fe8190b04ef138757d2321a74a19618d461f15cde5e75da138574",
    "publicKeyType": "compressed",
    "address": "1QBnFmp2EaaXBRV6zqap8fnpiByjkRPGLH",
    "lot": null,
    "sequence": null
}
BIP38 Decrypted: {
    "wif": "KxXg1sFbYEDJVNcSwiiYgjAMsQPuPaMPWiCLbyk4aKRfE5HpLAcH",
    "privateKey": "2713fa8c07b706c9beb7af3562857fdb1efd153621fa92add42ca50138c51ae2",
    "wifType": "wif-compressed",
    "publicKey": "03a8b6cbbf833fe8190b04ef138757d2321a74a19618d461f15cde5e75da138574",
    "publicKeyType": "compressed",
    "seed": "a10000693ffaab1ce8f287c13468d94903be63d34000d2b9",
    "address": "1QBnFmp2EaaXBRV6zqap8fnpiByjkRPGLH",
    "lot": null,
    "sequence": null
}
-----------------------------------------------------------------------------------------------------------------------------
Intermediate Code: passphraseaM6j3VLbDgMApDREbhWhun3zToZn8BBjYZYKq6qkEkajevTimoucMFhhCgwMDV
Encrypted WIF: {
    "encryptedWIF": "6PoJNjmzk21C5naBgUitezrm86H9TyPt7yqvVyst9hCvUtRLEo7oUTvfqc",
    "confirmationCode": "cfrm38VXB6UXHPx8e737o6p7Y8VVv83D77MLM9nJpmtCAC2BUWGmZfgcQX4jwdiHuaavzGTDDhL",
    "publicKey": "03e07bf474ba608d6ee8ee1a78b2218d372b4d0a4a6f1a80bb96bab16603708b63",
    "seed": "5fe669554ca8ec4463247933f08f150cb3324d99dd72eba2",
    "publicKeyType": "compressed",
    "address": "18u6Nz3GxLCsna9rEzXC2GGkWY3cgrqZRD"
}
Confirm Code: {
    "publicKey": "03e07bf474ba608d6ee8ee1a78b2218d372b4d0a4a6f1a80bb96bab16603708b63",
    "publicKeyType": "compressed",
    "address": "18u6Nz3GxLCsna9rEzXC2GGkWY3cgrqZRD",
    "lot": 863741,
    "sequence": 1
}
BIP38 Decrypted: {
    "wif": "L436BwGnF1q64obuPuihZMTxRppiyau75Xaf4ShTJ5nBc5EMx5tJ",
    "privateKey": "cb65ec1802c8f44d5a416a458c4d97eac7aab00d4533e9eb918a7bfbccb0b1da",
    "wifType": "wif-compressed",
    "publicKey": "03e07bf474ba608d6ee8ee1a78b2218d372b4d0a4a6f1a80bb96bab16603708b63",
    "publicKeyType": "compressed",
    "seed": "5fe669554ca8ec4463247933f08f150cb3324d99dd72eba2",
    "address": "18u6Nz3GxLCsna9rEzXC2GGkWY3cgrqZRD",
    "lot": 863741,
    "sequence": 1
}
-----------------------------------------------------------------------------------------------------------------------------
Intermediate Code: passphraseondJwvQGEWFNrMBiUhdVNwLNdPDHBRrVZkVuH3dVubC4JcuxLnKWFep8uGwhth
Encrypted WIF: {
    "encryptedWIF": "6PfXN4Up17PgFdoxEBVwAxRuaQ1UderDKQ2q6nGCrhLVPD7GS3awBfKtox",
    "confirmationCode": "cfrm38V5qTEpyzqDDgry1mEmRPEn4xaXC74tKbH9jfSpHkfiud3SW9dRSmhZHuTwvW78eVUWwjx",
    "publicKey": "04bc2b0adc1106e45fa86a3507cbec5bc834c33780c7ae774b885ac50c8489fc481ae5198457e5733e3f91e2b68df10ba55fa0408a918e4f37e475591cfa41d31d",
    "seed": "99241d58245c883896f80843d2846672d7312e6195ca1a6c",
    "publicKeyType": "uncompressed",
    "address": "12NzK7AbrtY5evVfDb7nnM5DNtbjGKBB6g"
}
Confirm Code: {
    "publicKey": "04bc2b0adc1106e45fa86a3507cbec5bc834c33780c7ae774b885ac50c8489fc481ae5198457e5733e3f91e2b68df10ba55fa0408a918e4f37e475591cfa41d31d",
    "publicKeyType": "uncompressed",
    "address": "12NzK7AbrtY5evVfDb7nnM5DNtbjGKBB6g",
    "lot": null,
    "sequence": null
}
BIP38 Decrypted: {
    "wif": "5KZ2wb3ANziUbxcxLDq6nK854r6wF3qnxvk6rBVnKhdrRS3YcHb",
    "privateKey": "e4c27e23f2b243ca0cea2695362a48aaefba35951bcbaad9ebab1d7ab2a1b8e9",
    "wifType": "wif",
    "publicKey": "04bc2b0adc1106e45fa86a3507cbec5bc834c33780c7ae774b885ac50c8489fc481ae5198457e5733e3f91e2b68df10ba55fa0408a918e4f37e475591cfa41d31d",
    "publicKeyType": "uncompressed",
    "seed": "99241d58245c883896f80843d2846672d7312e6195ca1a6c",
    "address": "12NzK7AbrtY5evVfDb7nnM5DNtbjGKBB6g",
    "lot": null,
    "sequence": null
}
-----------------------------------------------------------------------------------------------------------------------------
Intermediate Code: passphraseb7ruSNPsLdQF6TuHGftP9MBJM9mzUFqEpr37Quzua67SzYyhXtgGg32Ukkif4w
Encrypted WIF: {
    "encryptedWIF": "6PgD5Q4BChU5kScKdbcbmdUtkEu9fBTDkB6EHmErH4kRyzveKRodpHzimL",
    "confirmationCode": "cfrm38V84rmYgaHJLLMVTcRmZwnBF7Jj9gShJpWMfsM16r7DS1paysBseVo7WhJ7BwZUfh9ts8a",
    "publicKey": "0433f3d09ee3059b559194833063993626c6ce1bb25c3d3ee4e9b2d02ff7c3c6206d526a30d072c167176af1c45bf7331057c2ebc6701e3aebb74acdb3c2b9a5e5",
    "seed": "99241d58245c883896f80843d2846672d7312e6195ca1a6c",
    "publicKeyType": "uncompressed",
    "address": "1NwyXJShcScbkpB9dUwPqR3fv39Krt9xqH"
}
Confirm Code: {
    "publicKey": "0433f3d09ee3059b559194833063993626c6ce1bb25c3d3ee4e9b2d02ff7c3c6206d526a30d072c167176af1c45bf7331057c2ebc6701e3aebb74acdb3c2b9a5e5",
    "publicKeyType": "uncompressed",
    "address": "1NwyXJShcScbkpB9dUwPqR3fv39Krt9xqH",
    "lot": 567885,
    "sequence": 1
}
BIP38 Decrypted: {
    "wif": "5JdgMq9wsmqtMJ7YD5vahf89vgHQgeAqJieAP2h664vUqxhMriv",
    "privateKey": "6b9c6a32ae3b9d5fc2050f69e9f9825fece3276e3c979ae16e20c12f971de115",
    "wifType": "wif",
    "publicKey": "0433f3d09ee3059b559194833063993626c6ce1bb25c3d3ee4e9b2d02ff7c3c6206d526a30d072c167176af1c45bf7331057c2ebc6701e3aebb74acdb3c2b9a5e5",
    "publicKeyType": "uncompressed",
    "seed": "99241d58245c883896f80843d2846672d7312e6195ca1a6c",
    "address": "1NwyXJShcScbkpB9dUwPqR3fv39Krt9xqH",
    "lot": 567885,
    "sequence": 1
}
-----------------------------------------------------------------------------------------------------------------------------
Intermediate Code: passphraseondJwvQGEWFNrMBiUhdVNwLNdPDHBRrVZkVuH3dVubC4JcuxLnKWFep8uGwhth
Encrypted WIF: {
    "encryptedWIF": "6PnYeWbwUScx6DctoFqiJW2vDmsWCT6cVfwmjQXu8aTKLQ2aZfmin6RH6R",
    "confirmationCode": "cfrm38VUic4gbBuLjvrDaXgwMeK42YR5zGLjpgNDF6p7Ro4EVAe9HkeDhzNZxJU9PCJ7PsbHy5s",
    "publicKey": "03bc2b0adc1106e45fa86a3507cbec5bc834c33780c7ae774b885ac50c8489fc48",
    "seed": "99241d58245c883896f80843d2846672d7312e6195ca1a6c",
    "publicKeyType": "compressed",
    "address": "1AUJ4rSiyRd7CmHo6K6n12QPpa1vKW2LaG"
}
Confirm Code: {
    "publicKey": "03bc2b0adc1106e45fa86a3507cbec5bc834c33780c7ae774b885ac50c8489fc48",
    "publicKeyType": "compressed",
    "address": "1AUJ4rSiyRd7CmHo6K6n12QPpa1vKW2LaG",
    "lot": null,
    "sequence": null
}
BIP38 Decrypted: {
    "wif": "L4tPZwEYQ5k4qJVhDqdJWzzCwyjCR1YMsrDEp5L33YMf8eKHmk5o",
    "privateKey": "e4c27e23f2b243ca0cea2695362a48aaefba35951bcbaad9ebab1d7ab2a1b8e9",
    "wifType": "wif-compressed",
    "publicKey": "03bc2b0adc1106e45fa86a3507cbec5bc834c33780c7ae774b885ac50c8489fc48",
    "publicKeyType": "compressed",
    "seed": "99241d58245c883896f80843d2846672d7312e6195ca1a6c",
    "address": "1AUJ4rSiyRd7CmHo6K6n12QPpa1vKW2LaG",
    "lot": null,
    "sequence": null
}
-----------------------------------------------------------------------------------------------------------------------------
Intermediate Code: passphraseb7ruSNDGP7cmpocKZC2U6hDfT4dFEPB2dpdr9UNjwwUW2tSYkKukFv4JNYnXAs
Encrypted WIF: {
    "encryptedWIF": "6PoG6xLK7sgeZP8gPzNmFvmp4serw1MTprunK29YwbwnxsnU7Jmb6EpHqs",
    "confirmationCode": "cfrm38VX3h421KiP57NBU3ohrBh1bAgBbMvqntvcqw6wfgq9EaBmDJxLx3Mq6hTmRxBnLzQa8kR",
    "publicKey": "03bf9c150cef682e643e4745a4bba70fd183bf1726e3dd45d76fef599b39a3e1fc",
    "seed": "99241d58245c883896f80843d2846672d7312e6195ca1a6c",
    "publicKeyType": "compressed",
    "address": "15u9QmfwXC5Hi9mK9qwHCuCdGCw1rPwmug"
}
Confirm Code: {
    "publicKey": "03bf9c150cef682e643e4745a4bba70fd183bf1726e3dd45d76fef599b39a3e1fc",
    "publicKeyType": "compressed",
    "address": "15u9QmfwXC5Hi9mK9qwHCuCdGCw1rPwmug",
    "lot": 369861,
    "sequence": 1
}
BIP38 Decrypted: {
    "wif": "L1HftYcdEQ3D7Vn6f1psXumjY5PLdtGLx781C2bLnzZcPFTM7gDQ",
    "privateKey": "7963113c7ec95bedb41d415e393ea07edcdb2fe9ab080faededd38b210b320ff",
    "wifType": "wif-compressed",
    "publicKey": "03bf9c150cef682e643e4745a4bba70fd183bf1726e3dd45d76fef599b39a3e1fc",
    "publicKeyType": "compressed",
    "seed": "99241d58245c883896f80843d2846672d7312e6195ca1a6c",
    "address": "15u9QmfwXC5Hi9mK9qwHCuCdGCw1rPwmug",
    "lot": 369861,
    "sequence": 1
}
-----------------------------------------------------------------------------------------------------------------------------
```
</details>

More examples, one for each mode, are in [examples](https://github.com/hdwallet-io/hdwallet.js/tree/master/packages/bip38/examples).

##### Other cryptocurrencies and networks:

Pass any cryptocurrency class of `@hdwallet/bip38/cryptocurrencies` and one of its networks:

```ts
import { Litecoin, Bismuth } from '@hdwallet/bip38/cryptocurrencies';

new BIP38(Litecoin, 'mainnet');
new BIP38(Bismuth, 'testnet');
```

The cryptocurrency classes of [`@hdwallet/core`](https://www.npmjs.com/package/@hdwallet/core) work too, for those that support BIP38, so a wallet built with `@hdwallet/core` can pass its own class (`@hdwallet/bip38` still does not depend on it):

```ts
import { Bitcoin } from '@hdwallet/core/cryptocurrencies';

new BIP38(Bitcoin, 'mainnet');
```

A class without BIP38 support, like `Ethereum` of `@hdwallet/core`, or anything that is not a cryptocurrency class, throws a `CryptocurrencyError`. The package also exports the rest of what BIP38 is built on, as python-bip38 does: `@hdwallet/bip38/secp256k1`, `@hdwallet/bip38/p2pkh-address`, `@hdwallet/bip38/wif`, `@hdwallet/bip38/crypto`, `@hdwallet/bip38/utils` and `@hdwallet/bip38/libs/base58`.

## API

| Method | Returns |
|:--|:--|
| `new BIP38(cryptocurrency, network = 'mainnet')` | |
| `BIP38.intermediateCode(passphrase, { lot, sequence, ownerSalt })` | `Promise<string>` |
| `bip38.encrypt(wif, passphrase, { network })` | `Promise<string>` |
| `bip38.createNewEncryptedWIF(intermediateCode, wifType = 'wif', { seed, network })` | `{ encryptedWIF, confirmationCode, publicKey, seed, publicKeyType, address }` |
| `bip38.confirmCode(passphrase, confirmationCode, { network, detail })` | `Promise<string>`, or the full result with `detail: true` |
| `bip38.decrypt(encryptedWIF, passphrase, { network, detail })` | `Promise<string>`, or the full result with `detail: true` |

BIP38 runs scrypt with N=16384, r=8, p=8 on the passphrase, which takes about a second. `intermediateCode`, `encrypt`, `confirmCode` and `decrypt` take an `onProgress` callback with a value from 0 to 1:

```ts
await bip38.decrypt(encryptedWIF, passphrase, { onProgress: (progress: number) => console.log(`${Math.round(progress * 100)}%`) });
```

In a browser, run them in a Web Worker to keep the page responsive while scrypt works. For scripts, each has a blocking variant with the same arguments: `intermediateCodeSync`, `encryptSync`, `confirmCodeSync` and `decryptSync`. `createNewEncryptedWIF` needs no passphrase, so it is always synchronous.

Errors are subclasses of `BIP38Error`: `PassphraseError` (wrong passphrase, invalid intermediate code), `WIFError`, `NetworkError` and `CryptocurrencyError`. Check them with `instanceof`.

## Development

This package lives in the [hdwallet.js](https://github.com/hdwallet-io/hdwallet.js) repository, as an npm workspace next to `@hdwallet/core` (without depending on it), and is released with it under the same version (see the [CHANGELOG](https://github.com/hdwallet-io/hdwallet.js/blob/master/CHANGELOG.md)). To get started, just fork the repository, clone it locally, and run from its root:

```sh
npm ci
npm run build:bip38
```

## Testing

You can run the tests with:

```sh
npm run test:bip38
```

To see the coverage:

```sh
npm run test:coverage --workspace @hdwallet/bip38
```

## Contributing

Feel free to open an [issue](https://github.com/hdwallet-io/hdwallet.js/issues) if you find a problem,
or a pull request if you've solved an issue. And also any help in testing, development,
documentation and other tasks is highly appreciated and useful to the project.
There are tasks for contributors of all experience levels.

For more information, see the [CONTRIBUTING.md](https://github.com/hdwallet-io/hdwallet.js/blob/master/CONTRIBUTING.md) file.

## Supported Cryptocurrencies

This module supports more than 150+ cryptocurrencies, including the following:

<table><thead><tr><th align='left'><div style="margin: 0;">Name</div></th><th><div style="margin: 0;">Network</div></th><th><div style="margin: 0;">WIF Prefix</div></th><th><div style="margin: 0;">Address Prefix</div></th></tr></thead><tbody><tr><td align='left' rowspan='1'>Adcoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xb0</code></td><td align='center'><code>0x17</code></td></tr><tr><td align='left' rowspan='1'>Anon</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x0582</code></td></tr><tr><td align='left' rowspan='1'>Argoneum</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xbf</code></td><td align='center'><code>0x32</code></td></tr><tr><td align='left' rowspan='1'>Artax</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x97</code></td><td align='center'><code>0x17</code></td></tr><tr><td align='left' rowspan='1'>Aryacoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x97</code></td><td align='center'><code>0x17</code></td></tr><tr><td align='left' rowspan='1'>Asiacoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x97</code></td><td align='center'><code>0x17</code></td></tr><tr><td align='left' rowspan='1'>Auroracoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x97</code></td><td align='center'><code>0x17</code></td></tr><tr><td align='left' rowspan='1'>Avian</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x3c</code></td></tr><tr><td align='left' rowspan='1'>Axe</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xcc</code></td><td align='center'><code>0x37</code></td></tr><tr><td align='left' rowspan='1'>Bata</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xa4</code></td><td align='center'><code>0x19</code></td></tr><tr><td align='left' rowspan='1'>BeetleCoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x99</code></td><td align='center'><code>0x1a</code></td></tr><tr><td align='left' rowspan='1'>BelaCoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x99</code></td><td align='center'><code>0x19</code></td></tr><tr><td align='left' rowspan='2'>Bismuth</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x4f545b</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0xef</code></td><td align='center'><code>0x017ab685</code></td></tr><tr><td align='left' rowspan='1'>BitCloud</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x99</code></td><td align='center'><code>0x19</code></td></tr><tr><td align='left' rowspan='1'>BitSend</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xcc</code></td><td align='center'><code>0x66</code></td></tr><tr><td align='left' rowspan='3'>Bitcoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x00</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0xef</code></td><td align='center'><code>0x6f</code></td></tr><tr><td align='center'><code>regtest</code></td><td align='center'><code>0xef</code></td><td align='center'><code>0x6f</code></td></tr><tr><td align='left' rowspan='1'>BitcoinAtom</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x17</code></td></tr><tr><td align='left' rowspan='1'>BitcoinGold</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x26</code></td></tr><tr><td align='left' rowspan='1'>BitcoinGreen</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x2e</code></td><td align='center'><code>0x26</code></td></tr><tr><td align='left' rowspan='1'>BitcoinPlus</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x99</code></td><td align='center'><code>0x19</code></td></tr><tr><td align='left' rowspan='2'>BitcoinPrivate</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x1325</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0xef</code></td><td align='center'><code>0x1957</code></td></tr><tr><td align='left' rowspan='1'>BitcoinSV</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x00</code></td></tr><tr><td align='left' rowspan='1'>BitcoinZ</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x1cb8</code></td></tr><tr><td align='left' rowspan='1'>Bitcore</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x03</code></td></tr><tr><td align='left' rowspan='1'>Blackcoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x99</code></td><td align='center'><code>0x19</code></td></tr><tr><td align='left' rowspan='1'>BlockStamp</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x00</code></td></tr><tr><td align='left' rowspan='2'>Blocknode</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x4b</code></td><td align='center'><code>0x19</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0x89</code></td><td align='center'><code>0x55</code></td></tr><tr><td align='left' rowspan='1'>Bolivarcoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xd5</code></td><td align='center'><code>0x55</code></td></tr><tr><td align='left' rowspan='1'>BritCoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x99</code></td><td align='center'><code>0x19</code></td></tr><tr><td align='left' rowspan='1'>CPUChain</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x1c</code></td></tr><tr><td align='left' rowspan='1'>CanadaeCoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x9c</code></td><td align='center'><code>0x1c</code></td></tr><tr><td align='left' rowspan='1'>Cannacoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x9c</code></td><td align='center'><code>0x1c</code></td></tr><tr><td align='left' rowspan='1'>Clams</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x85</code></td><td align='center'><code>0x89</code></td></tr><tr><td align='left' rowspan='1'>ClubCoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x99</code></td><td align='center'><code>0x1c</code></td></tr><tr><td align='left' rowspan='1'>Compcoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x9c</code></td><td align='center'><code>0x1c</code></td></tr><tr><td align='left' rowspan='1'>CranePay</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x7b</code></td><td align='center'><code>0x1c</code></td></tr><tr><td align='left' rowspan='1'>Crave</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x99</code></td><td align='center'><code>0x46</code></td></tr><tr><td align='left' rowspan='2'>Dash</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xcc</code></td><td align='center'><code>0x4c</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0xef</code></td><td align='center'><code>0x8c</code></td></tr><tr><td align='left' rowspan='1'>DeepOnion</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x9f</code></td><td align='center'><code>0x1f</code></td></tr><tr><td align='left' rowspan='1'>Defcoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x9e</code></td><td align='center'><code>0x1e</code></td></tr><tr><td align='left' rowspan='1'>Denarius</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x9e</code></td><td align='center'><code>0x1e</code></td></tr><tr><td align='left' rowspan='1'>Diamond</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xda</code></td><td align='center'><code>0x5a</code></td></tr><tr><td align='left' rowspan='1'>DigiByte</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x1e</code></td></tr><tr><td align='left' rowspan='1'>Digitalcoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x9e</code></td><td align='center'><code>0x1e</code></td></tr><tr><td align='left' rowspan='2'>Divi</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xd4</code></td><td align='center'><code>0x1e</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0xd4</code></td><td align='center'><code>0x1e</code></td></tr><tr><td align='left' rowspan='2'>Dogecoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xf1</code></td><td align='center'><code>0x1e</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0xf1</code></td><td align='center'><code>0x71</code></td></tr><tr><td align='left' rowspan='1'>EDRCoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xdd</code></td><td align='center'><code>0x5d</code></td></tr><tr><td align='left' rowspan='1'>Ecoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xdc</code></td><td align='center'><code>0x5c</code></td></tr><tr><td align='left' rowspan='1'>Einsteinium</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xa1</code></td><td align='center'><code>0x21</code></td></tr><tr><td align='left' rowspan='1'>Elastos</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x21</code></td></tr><tr><td align='left' rowspan='1'>Energi</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x6a</code></td><td align='center'><code>0x21</code></td></tr><tr><td align='left' rowspan='1'>EuropeCoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xa8</code></td><td align='center'><code>0x21</code></td></tr><tr><td align='left' rowspan='2'>Evrmore</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x21</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0xef</code></td><td align='center'><code>0x6f</code></td></tr><tr><td align='left' rowspan='1'>ExclusiveCoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xa1</code></td><td align='center'><code>0x21</code></td></tr><tr><td align='left' rowspan='2'>FIX</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x3c</code></td><td align='center'><code>0x23</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0xed</code></td><td align='center'><code>0x4c</code></td></tr><tr><td align='left' rowspan='1'>Feathercoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x8e</code></td><td align='center'><code>0x0e</code></td></tr><tr><td align='left' rowspan='1'>Firo</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xd2</code></td><td align='center'><code>0x52</code></td></tr><tr><td align='left' rowspan='1'>Firstcoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xa3</code></td><td align='center'><code>0x23</code></td></tr><tr><td align='left' rowspan='1'>Flashcoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xc4</code></td><td align='center'><code>0x44</code></td></tr><tr><td align='left' rowspan='1'>Flux</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x1cb8</code></td></tr><tr><td align='left' rowspan='2'>Foxdcoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x23</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0xef</code></td><td align='center'><code>0x5f</code></td></tr><tr><td align='left' rowspan='1'>FujiCoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xa4</code></td><td align='center'><code>0x24</code></td></tr><tr><td align='left' rowspan='1'>GCRCoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x9a</code></td><td align='center'><code>0x26</code></td></tr><tr><td align='left' rowspan='1'>GameCredits</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xa6</code></td><td align='center'><code>0x26</code></td></tr><tr><td align='left' rowspan='1'>GoByte</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xc6</code></td><td align='center'><code>0x26</code></td></tr><tr><td align='left' rowspan='1'>Gridcoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xbe</code></td><td align='center'><code>0x3e</code></td></tr><tr><td align='left' rowspan='2'>GroestlCoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x24</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0xef</code></td><td align='center'><code>0x6f</code></td></tr><tr><td align='left' rowspan='1'>Gulden</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x62</code></td><td align='center'><code>0x26</code></td></tr><tr><td align='left' rowspan='1'>Helleniccoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xb0</code></td><td align='center'><code>0x30</code></td></tr><tr><td align='left' rowspan='1'>Hempcoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xa8</code></td><td align='center'><code>0x28</code></td></tr><tr><td align='left' rowspan='1'>Horizen</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x2089</code></td></tr><tr><td align='left' rowspan='1'>Hush</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x1cb8</code></td></tr><tr><td align='left' rowspan='1'>IXCoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x8a</code></td></tr><tr><td align='left' rowspan='1'>InsaneCoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x37</code></td><td align='center'><code>0x66</code></td></tr><tr><td align='left' rowspan='1'>InternetOfPeople</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x31</code></td><td align='center'><code>0x75</code></td></tr><tr><td align='left' rowspan='1'>Jumbucks</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xab</code></td><td align='center'><code>0x2b</code></td></tr><tr><td align='left' rowspan='1'>Kobocoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xa3</code></td><td align='center'><code>0x23</code></td></tr><tr><td align='left' rowspan='1'>Komodo</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xbc</code></td><td align='center'><code>0x3c</code></td></tr><tr><td align='left' rowspan='1'>LBRYCredits</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x1c</code></td><td align='center'><code>0x55</code></td></tr><tr><td align='left' rowspan='1'>Landcoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xb0</code></td><td align='center'><code>0x30</code></td></tr><tr><td align='left' rowspan='1'>Linx</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xcb</code></td><td align='center'><code>0x4b</code></td></tr><tr><td align='left' rowspan='2'>Litecoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xb0</code></td><td align='center'><code>0x30</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0xef</code></td><td align='center'><code>0x6f</code></td></tr><tr><td align='left' rowspan='1'>LitecoinCash</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xb0</code></td><td align='center'><code>0x1c</code></td></tr><tr><td align='left' rowspan='1'>LitecoinZ</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x0ab3</code></td></tr><tr><td align='left' rowspan='1'>Lkrcoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xb0</code></td><td align='center'><code>0x30</code></td></tr><tr><td align='left' rowspan='1'>Lynx</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xad</code></td><td align='center'><code>0x2d</code></td></tr><tr><td align='left' rowspan='1'>Mazacoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xe0</code></td><td align='center'><code>0x32</code></td></tr><tr><td align='left' rowspan='1'>Megacoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xb2</code></td><td align='center'><code>0x32</code></td></tr><tr><td align='left' rowspan='1'>Minexcoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x4b</code></td></tr><tr><td align='left' rowspan='1'>Monacoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xb0</code></td><td align='center'><code>0x32</code></td></tr><tr><td align='left' rowspan='1'>Monk</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x37</code></td><td align='center'><code>0x33</code></td></tr><tr><td align='left' rowspan='1'>Myriadcoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xb2</code></td><td align='center'><code>0x32</code></td></tr><tr><td align='left' rowspan='1'>NIX</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x26</code></td></tr><tr><td align='left' rowspan='1'>Namecoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x34</code></td></tr><tr><td align='left' rowspan='1'>Navcoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x96</code></td><td align='center'><code>0x35</code></td></tr><tr><td align='left' rowspan='1'>Neblio</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xb5</code></td><td align='center'><code>0x35</code></td></tr><tr><td align='left' rowspan='1'>Neoscoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xb1</code></td><td align='center'><code>0x35</code></td></tr><tr><td align='left' rowspan='1'>Neurocoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xb5</code></td><td align='center'><code>0x35</code></td></tr><tr><td align='left' rowspan='1'>NewYorkCoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xbc</code></td><td align='center'><code>0x3c</code></td></tr><tr><td align='left' rowspan='1'>Novacoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x88</code></td><td align='center'><code>0x08</code></td></tr><tr><td align='left' rowspan='1'>NuBits</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x96</code></td><td align='center'><code>0x19</code></td></tr><tr><td align='left' rowspan='1'>NuShares</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x95</code></td><td align='center'><code>0x3f</code></td></tr><tr><td align='left' rowspan='1'>OKCash</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x03</code></td><td align='center'><code>0x37</code></td></tr><tr><td align='left' rowspan='2'>Omni</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x00</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0xef</code></td><td align='center'><code>0x6f</code></td></tr><tr><td align='left' rowspan='1'>Onix</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xcb</code></td><td align='center'><code>0x4b</code></td></tr><tr><td align='left' rowspan='1'>Particl</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x6c</code></td><td align='center'><code>0x38</code></td></tr><tr><td align='left' rowspan='1'>Peercoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xb7</code></td><td align='center'><code>0x37</code></td></tr><tr><td align='left' rowspan='1'>Pesobit</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xb7</code></td><td align='center'><code>0x37</code></td></tr><tr><td align='left' rowspan='1'>Phore</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xd4</code></td><td align='center'><code>0x37</code></td></tr><tr><td align='left' rowspan='1'>Pinkcoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x83</code></td><td align='center'><code>0x03</code></td></tr><tr><td align='left' rowspan='2'>Pivx</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xd4</code></td><td align='center'><code>0x1e</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0xef</code></td><td align='center'><code>0x8b</code></td></tr><tr><td align='left' rowspan='1'>PoSWCoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xb7</code></td><td align='center'><code>0x37</code></td></tr><tr><td align='left' rowspan='1'>Potcoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xb7</code></td><td align='center'><code>0x37</code></td></tr><tr><td align='left' rowspan='1'>ProjectCoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x75</code></td><td align='center'><code>0x37</code></td></tr><tr><td align='left' rowspan='1'>Putincoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xb7</code></td><td align='center'><code>0x37</code></td></tr><tr><td align='left' rowspan='2'>Qtum</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x3a</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0xef</code></td><td align='center'><code>0x78</code></td></tr><tr><td align='left' rowspan='2'>RSK</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x00</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0xef</code></td><td align='center'><code>0x6f</code></td></tr><tr><td align='left' rowspan='1'>Rapids</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x2e</code></td><td align='center'><code>0x3d</code></td></tr><tr><td align='left' rowspan='2'>Ravencoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x3c</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x6f</code></td></tr><tr><td align='left' rowspan='1'>Reddcoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xbd</code></td><td align='center'><code>0x3d</code></td></tr><tr><td align='left' rowspan='1'>Ripple</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x00</code></td></tr><tr><td align='left' rowspan='1'>Ritocoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x8b</code></td><td align='center'><code>0x19</code></td></tr><tr><td align='left' rowspan='1'>Rubycoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xbc</code></td><td align='center'><code>0x3c</code></td></tr><tr><td align='left' rowspan='1'>Safecoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xbd</code></td><td align='center'><code>0x3d</code></td></tr><tr><td align='left' rowspan='1'>Saluscoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xbf</code></td><td align='center'><code>0x3f</code></td></tr><tr><td align='left' rowspan='1'>Scribe</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x6e</code></td><td align='center'><code>0x3c</code></td></tr><tr><td align='left' rowspan='2'>ShadowCash</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xbf</code></td><td align='center'><code>0x3f</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0xff</code></td><td align='center'><code>0x7f</code></td></tr><tr><td align='left' rowspan='2'>Slimcoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x46</code></td><td align='center'><code>0x3f</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0x57</code></td><td align='center'><code>0x6f</code></td></tr><tr><td align='left' rowspan='1'>Smileycoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x05</code></td><td align='center'><code>0x19</code></td></tr><tr><td align='left' rowspan='1'>Solarcoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x92</code></td><td align='center'><code>0x12</code></td></tr><tr><td align='left' rowspan='2'>Stash</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xcc</code></td><td align='center'><code>0x4c</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0xef</code></td><td align='center'><code>0x8c</code></td></tr><tr><td align='left' rowspan='2'>Stratis</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xbf</code></td><td align='center'><code>0x3f</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0xbf</code></td><td align='center'><code>0x41</code></td></tr><tr><td align='left' rowspan='2'>Sugarchain</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x3f</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0xef</code></td><td align='center'><code>0x42</code></td></tr><tr><td align='left' rowspan='1'>Syscoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x3f</code></td></tr><tr><td align='left' rowspan='1'>TOACoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xc1</code></td><td align='center'><code>0x41</code></td></tr><tr><td align='left' rowspan='2'>TWINS</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x42</code></td><td align='center'><code>0x49</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0xed</code></td><td align='center'><code>0x4c</code></td></tr><tr><td align='left' rowspan='1'>ThoughtAI</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x7b</code></td><td align='center'><code>0x07</code></td></tr><tr><td align='left' rowspan='1'>UltimateSecureCash</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xbf</code></td><td align='center'><code>0x44</code></td></tr><tr><td align='left' rowspan='1'>Unobtanium</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xe0</code></td><td align='center'><code>0x82</code></td></tr><tr><td align='left' rowspan='1'>Vcash</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xc7</code></td><td align='center'><code>0x47</code></td></tr><tr><td align='left' rowspan='1'>Verge</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x9e</code></td><td align='center'><code>0x1e</code></td></tr><tr><td align='left' rowspan='1'>Vertcoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x47</code></td></tr><tr><td align='left' rowspan='2'>Viacoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xc7</code></td><td align='center'><code>0x47</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0xff</code></td><td align='center'><code>0x7f</code></td></tr><tr><td align='left' rowspan='1'>VirtualCash</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xc7</code></td><td align='center'><code>0x47</code></td></tr><tr><td align='left' rowspan='1'>Vivo</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xc6</code></td><td align='center'><code>0x46</code></td></tr><tr><td align='left' rowspan='1'>Voxels</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xc6</code></td><td align='center'><code>0x46</code></td></tr><tr><td align='left' rowspan='1'>Wagerr</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xc7</code></td><td align='center'><code>0x49</code></td></tr><tr><td align='left' rowspan='1'>Whitecoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xc9</code></td><td align='center'><code>0x49</code></td></tr><tr><td align='left' rowspan='1'>Wincoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xc9</code></td><td align='center'><code>0x49</code></td></tr><tr><td align='left' rowspan='1'>XUEZ</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xd4</code></td><td align='center'><code>0x4b</code></td></tr><tr><td align='left' rowspan='1'>Ycash</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x1c28</code></td></tr><tr><td align='left' rowspan='1'>ZClassic</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x1cb8</code></td></tr><tr><td align='left' rowspan='2'>Zcash</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x1cb8</code></td></tr><tr><td align='center'><code>testnet</code></td><td align='center'><code>0xef</code></td><td align='center'><code>0x1d25</code></td></tr><tr><td align='left' rowspan='1'>Zetacoin</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xe0</code></td><td align='center'><code>0x50</code></td></tr><tr><td align='left' rowspan='1'>ZooBC</td><td align='center'><code>mainnet</code></td><td align='center'><code>0x80</code></td><td align='center'><code>0x00</code></td></tr><tr><td align='left' rowspan='1'>eGulden</td><td align='center'><code>mainnet</code></td><td align='center'><code>0xb0</code></td><td align='center'><code>0x30</code></td></tr></tbody></table>

## Donations

If you find this project valuable, you can support by donating to one of the addresses below.

<table>
  <tr>
    <td rowspan="3" align="center"><img src="https://raw.githubusercontent.com/meherett/meherett.github.io/refs/heads/master/public/png/donations/bitcoin.png" alt="Bitcoin donation QR code" width="110" style="min-width: 110px"></td>
    <th align="left" width="420">Bitcoin & Bitcoin Cash</th>
  </tr>
  <tr>
    <td>1ERyccKLgR58BCgCBjB9Gc7SFCuCpNF2jd</td>
  </tr>
  <tr>
    <td>BTC & BCH</td>
  </tr>
</table>

<table>
  <tr>
    <td rowspan="3" align="center"><img src="https://raw.githubusercontent.com/meherett/meherett.github.io/refs/heads/master/public/png/donations/evm.png" alt="EVM-Chains donation QR code" width="110" style="min-width: 110px"></td>
    <th align="left" width="420">Ethereum, BNB Chain, Polygon, ...</th>
  </tr>
  <tr>
    <td>0x95588Af254B66f766Ce79fCC2F3aA92A77C89f1c</td>
  </tr>
  <tr>
    <td>ETH, BNB, POL, USDT, USDC, ...</td>
  </tr>
</table>

## License

Distributed under the [MIT](https://github.com/hdwallet-io/hdwallet.js/blob/master/packages/bip38/LICENSE) license. See ``LICENSE`` for more information.
