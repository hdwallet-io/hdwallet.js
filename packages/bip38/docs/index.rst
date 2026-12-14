===========================================
Bitcoin Improvement Proposal - 0038 / BIP38
===========================================

|Build Status| |NPM Version| |NPM License| |NPM Downloads|

.. |Build Status| image:: https://img.shields.io/github/actions/workflow/status/hdwallet-io/hdwallet.js/tests.yml
   :target: https://github.com/hdwallet-io/hdwallet.js/actions/workflows/tests.yml

.. |NPM Version| image:: https://img.shields.io/npm/v/@hdwallet/bip38
   :target: https://www.npmjs.com/package/@hdwallet/bip38

.. |NPM License| image:: https://img.shields.io/npm/l/%40hdwallet%2Fbip38?color=%23000000
   :target: https://www.npmjs.com/package/@hdwallet/bip38

.. |NPM Downloads| image:: https://img.shields.io/npm/d18m/%40hdwallet%2Fbip38
   :target: https://www.npmjs.com/package/@hdwallet/bip38

A TypeScript library for the implementation of Bitcoin Improvement Proposal - 0038 / (BIP38) protocol.
This library supports both `No EC-multiply <https://github.com/bitcoin/bips/blob/master/bip-0038.mediawiki#encryption-when-ec-multiply-flag-is-not-used>`_ and `EC-multiply <https://github.com/bitcoin/bips/blob/master/bip-0038.mediawiki#encryption-when-ec-multiply-mode-is-used>`_ modes and is compatible with over 150+ cryptocurrencies.
It's specifically tailored for Pay-to-PubKey-Hash (P2PKH) address types.

For more info see the `Passphrase-protected private key - BIP38 <https://en.bitcoin.it/wiki/BIP_0038>`_ spec.

It is a port of `python-bip38 <https://github.com/hdwallet-io/python-bip38>`_ (see its `documentation <https://bip38.readthedocs.io>`_): it passes the same test vectors, and keys made by either library decrypt in the other. Like python-bip38 it stands alone, with its own cryptocurrencies, secp256k1 keys, P2PKH addresses, Base58 and WIF; it only depends on the `@noble <https://paulmillr.com/noble/>`_ cryptography libraries.

Installing BIP38
================

The easiest way to install ``@hdwallet/bip38`` is via npm:

.. code-block:: bash

    npm install @hdwallet/bip38

For the versions available, see the `tags on this repository <https://github.com/hdwallet-io/hdwallet.js/tags>`_; ``@hdwallet/bip38`` is released with ``@hdwallet/core`` under the same version.

Quick Usage
===========

no EC multiply:
~~~~~~~~~~~~~~~

.. code-block:: typescript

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

.. raw:: html

   <details open>
   <summary>Output</summary><br/>

.. code-block:: shell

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

.. raw:: html

   </details>

EC multiply:
~~~~~~~~~~~~

.. code-block:: typescript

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

.. raw:: html

   <details>
   <summary>Output</summary><br/>

.. code-block:: shell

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

.. raw:: html

   </details>

More examples, one for each mode, are in `examples <https://github.com/hdwallet-io/hdwallet.js/tree/master/packages/bip38/examples>`_.

Other cryptocurrencies and networks:
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Pass any cryptocurrency class of ``@hdwallet/bip38/cryptocurrencies`` and one of its networks, see :doc:`Supported Cryptocurrencies <cryptocurrencies>`:

.. code-block:: typescript

    import { Litecoin, Bismuth } from '@hdwallet/bip38/cryptocurrencies';

    new BIP38(Litecoin, 'mainnet');
    new BIP38(Bismuth, 'testnet');

The cryptocurrency classes of `@hdwallet/core <https://www.npmjs.com/package/@hdwallet/core>`_ work too, for those that support BIP38, so a wallet built with ``@hdwallet/core`` can pass its own class (``@hdwallet/bip38`` still does not depend on it):

.. code-block:: typescript

    import { Bitcoin } from '@hdwallet/core/cryptocurrencies';

    new BIP38(Bitcoin, 'mainnet');

A class without BIP38 support, like ``Ethereum`` of ``@hdwallet/core``, or anything that is not a cryptocurrency class, throws a ``CryptocurrencyError``.

Async methods and progress:
~~~~~~~~~~~~~~~~~~~~~~~~~~~

BIP38 runs scrypt with N=16384, r=8, p=8 on the passphrase, which takes about a second. ``intermediateCode``, ``encrypt``, ``confirmCode`` and ``decrypt`` take an ``onProgress`` callback with a value from 0 to 1:

.. code-block:: typescript

    await bip38.decrypt(encryptedWIF, passphrase, { onProgress: (progress: number) => console.log(`${Math.round(progress * 100)}%`) });

In a browser, run them in a Web Worker to keep the page responsive while scrypt works. For scripts, each has a blocking variant with the same arguments: ``intermediateCodeSync``, ``encryptSync``, ``confirmCodeSync`` and ``decryptSync``. ``createNewEncryptedWIF`` needs no passphrase, so it is always synchronous.

The methods are described in :doc:`BIP38 <bip38>`.

Development
===========

This package lives in the `hdwallet.js <https://github.com/hdwallet-io/hdwallet.js>`_ repository, as an npm workspace next to ``@hdwallet/core`` (without depending on it). We welcome pull requests. To get started, just fork the repository, clone it locally, and run from its root:

.. code-block:: bash

    npm ci
    npm run build:bip38

Testing
=======

You can run the tests with:

.. code-block:: bash

    npm run test:bip38

To see the coverage:

.. code-block:: bash

    npm run test:coverage --workspace @hdwallet/bip38

Contributing
============

Feel free to open an `issue <https://github.com/hdwallet-io/hdwallet.js/issues>`_ if you find a problem,
or a pull request if you've solved an issue. And also any help in testing, development,
documentation and other tasks is highly appreciated and useful to the project.
There are tasks for contributors of all experience levels.

For more information, see the `CONTRIBUTING.md <https://github.com/hdwallet-io/hdwallet.js/blob/master/CONTRIBUTING.md>`_ file.

License
=======

Distributed under the `MIT <https://github.com/hdwallet-io/hdwallet.js/blob/master/packages/bip38/LICENSE>`_ license. See ``LICENSE`` for more information.
