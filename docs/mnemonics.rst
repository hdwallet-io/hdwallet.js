Mnemonics
=========

.. js:autoclass:: index.MNEMONICS
   :members:

   .. list-table::
      :header-rows: 1
      :widths: 20 80

      * - Name
        - Class
      * - Algorand
        - :js:class:`algorand.mnemonic.AlgorandMnemonic`
      * - BIP39
        - :js:class:`bip39.mnemonic.BIP39Mnemonic`
      * - Electrum-V1
        - :js:class:`electrum.v1.mnemonic.ElectrumV1Mnemonic`
      * - Electrum-V2
        - :js:class:`electrum.v2.mnemonic.ElectrumV2Mnemonic`
      * - Monero
        - :js:class:`monero.mnemonic.MoneroMnemonic`
      * - SLIP39
        - :js:class:`slip39.mnemonic.SLIP39Mnemonic`

.. js:autoclass:: mnemonic.Mnemonic
   :members:

.. js:autoclass:: algorand/mnemonic.AlgorandMnemonic
   :members:

.. code-block:: javascript

   const { MNEMONICS, AlgorandMnemonic, ALGORAND_MNEMONIC_STRENGTHS } = await import('./src/mnemonics/index.js');
   MNEMONICS.names()
   console.log(MNEMONICS.getNames());
   // Output: [ 'Algorand', 'BIP39', 'Electrum-V1', 'Electrum-V2', 'Monero' ]
   MNEMONICS.classes()
   console.log(MNEMONICS.getClasses());
   // Output: [ [class AlgorandMnemonic], [class BIP39Mnemonic], ... ]
   MNEMONICS.getMnemonicClass("Algorand")
   console.log(MNEMONICS.getMnemonicClass("Algorand"));
   // Output: [class AlgorandMnemonic]
   MNEMONICS.getMnemonicClass("Algorand") === AlgorandMnemonic
   console.log(MNEMONICS.getMnemonicClass("Algorand") === AlgorandMnemonic);
   // Output: true
   MNEMONICS.isMnemonic("Algorand")
   console.log(MNEMONICS.isMnemonic("Algorand"));
   // Output: true
   ALGORAND_MNEMONIC_STRENGTHS.TWENTY_FIVE
   console.log(ALGORAND_MNEMONIC_STRENGTHS.TWENTY_FIVE);
   // Output: 25

.. js:autoclass:: bip39/mnemonic.BIP39Mnemonic
   :members:

.. code-block:: javascript

    const { MNEMONICS, BIP39Mnemonic, BIP39_MNEMONIC_STRENGTHS } = await import('./src/mnemonics/index.js');
    MNEMONICS.names()
    console.log(MNEMONICS.getNames());
    // Output: [ 'Algorand', 'BIP39', 'Electrum-V1', 'Electrum-V2', 'Monero' ]
    MNEMONICS.classes()
    console.log(MNEMONICS.getClasses());
    // Output: [ [class AlgorandMnemonic], [class BIP39Mnemonic], ... ]
    MNEMONICS.getMnemonicClass("BIP39")
    console.log(MNEMONICS.getMnemonicClass("BIP39"));
    // Output: [class BIP39Mnemonic]
    MNEMONICS.getMnemonicClass("BIP39") === BIP39Mnemonic
    console.log(MNEMONICS.getMnemonicClass("BIP39") === BIP39Mnemonic);
    // Output: true
    MNEMONICS.isMnemonic("BIP39")
    console.log(MNEMONICS.isMnemonic("BIP39"));
    // Output: true
    BIP39_MNEMONIC_STRENGTHS.TWELVE
    console.log(BIP39_MNEMONIC_STRENGTHS.TWELVE);
    // Output: 12
    BIP39_MNEMONIC_STRENGTHS.TWENTY_FOUR
    console.log(BIP39_MNEMONIC_STRENGTHS.TWENTY_FOUR);
    // Output: 24

.. js:autoclass:: electrum/v1/mnemonic.ElectrumV1Mnemonic
   :members:

.. code-block:: javascript

   const { MNEMONICS, ElectrumV1Mnemonic, ELECTRUM_V1_MNEMONIC_WORDS, ELECTRUM_V1_MNEMONIC_LANGUAGES } = await import('./src/mnemonics/index.js');
   MNEMONICS.names()
   console.log(MNEMONICS.getNames());
   // Output: [ 'Algorand', 'BIP39', 'Electrum-V1', 'Electrum-V2', 'Monero' ]
   MNEMONICS.classes()
   console.log(MNEMONICS.getClasses());
   // Output: [ [class AlgorandMnemonic], [class BIP39Mnemonic], [class ElectrumV1Mnemonic], ... ]
   MNEMONICS.getMnemonicClass("Electrum-V1")
   console.log(MNEMONICS.getMnemonicClass("Electrum-V1"));
   // Output: [class ElectrumV1Mnemonic]
   MNEMONICS.getMnemonicClass("Electrum-V1") === ElectrumV1Mnemonic
   console.log(MNEMONICS.getMnemonicClass("Electrum-V1") === ElectrumV1Mnemonic);
   // Output: true
   MNEMONICS.isMnemonic("Electrum-V1")
   console.log(MNEMONICS.isMnemonic("Electrum-V1"));
   // Output: true
   ELECTRUM_V1_MNEMONIC_WORDS.TWELVE
   console.log(ELECTRUM_V1_MNEMONIC_WORDS.TWELVE);
   // Output: 12
   ELECTRUM_V1_MNEMONIC_LANGUAGES.ENGLISH
   console.log(ELECTRUM_V1_MNEMONIC_LANGUAGES.ENGLISH);
   // Output: 'english'


.. js:autoclass:: electrum/v2/mnemonic.ElectrumV2Mnemonic
   :members:

.. code-block:: javascript

    const { MNEMONICS, ElectrumV2Mnemonic, ELECTRUM_V2_MNEMONIC_WORDS, ELECTRUM_V2_MNEMONIC_LANGUAGES, ELECTRUM_V2_MNEMONIC_TYPES } = await import('./src/mnemonics/index.js');
    MNEMONICS.names()
    console.log(MNEMONICS.getNames());
    // Output: [ 'Algorand', 'BIP39', 'Electrum-V1', 'Electrum-V2', 'Monero' ]
    MNEMONICS.classes()
    console.log(MNEMONICS.getClasses());
    // Output: [ [class AlgorandMnemonic], [class BIP39Mnemonic], [class ElectrumV1Mnemonic], [class ElectrumV2Mnemonic], [class MoneroMnemonic] ]
    MNEMONICS.getMnemonicClass("Electrum-V2")
    console.log(MNEMONICS.getMnemonicClass("Electrum-V2"));
    // Output: [class ElectrumV2Mnemonic]
    MNEMONICS.getMnemonicClass("Electrum-V2") === ElectrumV2Mnemonic
    console.log(MNEMONICS.getMnemonicClass("Electrum-V2") === ElectrumV2Mnemonic);
    // Output: true
    MNEMONICS.isMnemonic("Electrum-V2")
    console.log(MNEMONICS.isMnemonic("Electrum-V2"));
    // Output: true
    ELECTRUM_V2_MNEMONIC_WORDS.TWELVE
    console.log(ELECTRUM_V2_MNEMONIC_WORDS.TWELVE);
    // Output: 12
    ELECTRUM_V2_MNEMONIC_WORDS.TWENTY_FOUR
    console.log(ELECTRUM_V2_MNEMONIC_WORDS.TWENTY_FOUR);
    // Output: 24
    ELECTRUM_V2_MNEMONIC_LANGUAGES.ENGLISH
    console.log(ELECTRUM_V2_MNEMONIC_LANGUAGES.ENGLISH);
    // Output: 'english'
    ELECTRUM_V2_MNEMONIC_TYPES.SEGWIT
    console.log(ELECTRUM_V2_MNEMONIC_TYPES.SEGWIT);
    // Output: 'segwit'

Electrum-V2 mnemonics are normalized like Electrum's ``normalize_text`` (lower case, accents removed, no spaces
between CJK characters). Mnemonics made by hdwallet.js 1.0.0-beta.14 and earlier, or python-hdwallet v3.7.1 and
earlier, which were normalized with NFKD only, can be opened with ``legacy: true``:

.. code-block:: javascript

    const mnemonic = '松 因 鼻 综 走 遇 欧 冒 们 橡 二 皮 纷 什 督 绳 激 结 零 疾 纶 悉 紧 和';
    console.log(ElectrumV2Mnemonic.isValid(mnemonic, { mnemonicType: 'standard' }));
    // Output: false
    console.log(ElectrumV2Mnemonic.isValid(mnemonic, { mnemonicType: 'standard', legacy: true }));
    // Output: true
    console.log(new ElectrumV2Mnemonic(mnemonic, { mnemonicType: 'standard', legacy: true }).getLegacy());
    // Output: true

.. js:autoclass:: monero/mnemonic.MoneroMnemonic
   :members:

.. code-block:: javascript

    const { MNEMONICS, MoneroMnemonic, MONERO_MNEMONIC_STRENGTHS } = await import('./src/mnemonics/index.js');
    MNEMONICS.names()
    console.log(MNEMONICS.getNames());
    // Output: [ 'Algorand', 'BIP39', 'Electrum-V1', 'Electrum-V2', 'Monero' ]
    MNEMONICS.classes()
    console.log(MNEMONICS.getClasses());
    // Output: [ [class AlgorandMnemonic], [class BIP39Mnemonic], ... ]
    MNEMONICS.getMnemonicClass("Monero")
    console.log(MNEMONICS.getMnemonicClass("Monero"));
    // Output: [class MoneroMnemonic]
    MNEMONICS.getMnemonicClass("Monero") === MoneroMnemonic
    console.log(MNEMONICS.getMnemonicClass("Monero") === MoneroMnemonic);
    // Output: true
    MNEMONICS.isMnemonic("Monero")
    console.log(MNEMONICS.isMnemonic("Monero"));
    // Output: true
    MONERO_MNEMONIC_STRENGTHS.ONE_HUNDRED_TWENTY_EIGHT
    console.log(MONERO_MNEMONIC_STRENGTHS.ONE_HUNDRED_TWENTY_EIGHT);
    // Output: 128
    MONERO_MNEMONIC_STRENGTHS.TWO_HUNDRED_FIFTY_SIX
    console.log(MONERO_MNEMONIC_STRENGTHS.TWO_HUNDRED_FIFTY_SIX);
    // Output: 256


.. js:autoclass:: slip39/mnemonic.SLIP39Mnemonic
   :members:

.. code-block:: javascript

    const { MNEMONICS, SLIP39Mnemonic } = await import('./src/mnemonics/index.js');
    console.log(MNEMONICS.getMnemonicClass("SLIP39") === SLIP39Mnemonic);
    // Output: true

    // Split a master secret into 3 shares, any 2 of them recover it
    const shares = SLIP39Mnemonic.fromEntropy('ff'.repeat(16), 'english', {
      groupThreshold: 1, groups: '2/3', passphrase: 'hdwallet'
    }).split('\n');
    console.log(shares.length);
    // Output: 3
    console.log(SLIP39Mnemonic.decode([shares[0], shares[2]], { passphrase: 'hdwallet' }));
    // Output: 'ffffffffffffffffffffffffffffffff'

    // Back up BIP39 words as shares, then recover the same words
    const words = 'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about';
    const backup = SLIP39Mnemonic.fromBIP39(words, { groups: '2/3' }).split('\n');
    console.log(SLIP39Mnemonic.toBIP39(backup.slice(1)) === words);
    // Output: true
