// SPDX-License-Identifier: MIT

import { HDWallet } from '../../../src';
import { Bitcoin } from '../../../src/cryptocurrencies';
import { ElectrumV2HD } from '../../../src/hds';
import { ElectrumV2Entropy } from '../../../src/entropies';
import { ElectrumV2Seed } from '../../../src/seeds';
import { BIP39Mnemonic, ElectrumV2Mnemonic } from '../../../src/mnemonics';
import { MnemonicError } from '../../../src/exceptions';

// Vectors from SEED_TEST_CASES in Electrum's tests/test_mnemonic.py
const ELECTRUM_SEED_VECTORS: [string, string | null, string, string][] = [
  [
    'wild father tree among universe such mobile favorite target dynamic credit identify',
    null, 'segwit',
    'aac2a6302e48577ab4b46f23dbae0774e2e62c796f797d0a1b5faeb528301e3064342dafb79069e7c4c6b8c38ae11d7a973bec0d4f70626f8cc5184a8d0b0756'
  ],
  [
    'wild father tree among universe such mobile favorite target dynamic credit identify',
    'Did you ever hear the tragedy of Darth Plagueis the Wise?', 'segwit',
    '4aa29f2aeb0127efb55138ab9e7be83b36750358751906f86c662b21a1ea1370f949e6d1a12fa56d3d93cadda93038c76ac8118597364e46f5156fde6183c82f'
  ],
  [
    'almíbar tibio superar vencer hacha peatón príncipe matar consejo polen vehículo odisea',
    null, 'standard',
    '18bffd573a960cc775bbd80ed60b7dc00bc8796a186edebe7fc7cf1f316da0fe937852a969c5c79ded8255cdf54409537a16339fbe33fb9161af793ea47faa7a'
  ],
  [
    'almíbar tibio superar vencer hacha peatón príncipe matar consejo polen vehículo odisea',
    'araña difícil solución término cárcel', 'standard',
    '363dec0e575b887cfccebee4c84fca5a3a6bed9d0e099c061fa6b85020b031f8fe3636d9af187bf432d451273c625e20f24f651ada41aae2c4ea62d87e9fa44c'
  ],
  [
    'equipo fiar auge langosta hacha calor trance cubrir carro pulmón oro áspero',
    null, 'segwit',
    '001ebce6bfde5851f28a0d44aae5ae0c762b600daf3b33fc8fc630aee0d207646b6f98b18e17dfe3be0a5efe2753c7cdad95860adbbb62cecad4dedb88e02a64'
  ],
  [
    '眼 悲 叛 改 节 跃 衡 响 疆 股 遂 冬',
    null, 'segwit',
    '0b9077db7b5a50dbb6f61821e2d35e255068a5847e221138048a20e12d80b673ce306b6fe7ac174ebc6751e11b7037be6ee9f17db8040bb44f8466d519ce2abf'
  ],
  [
    '眼 悲 叛 改 节 跃 衡 响 疆 股 遂 冬',
    '给我一些测试向量谷歌', 'segwit',
    '6c03dd0615cf59963620c0af6840b52e867468cc64f20a1f4c8155705738e87b8edb0fc8a6cee4085776cb3a629ff88bb1a38f37085efdbf11ce9ec5a7fa5f71'
  ]
];

// Made by hdwallet v3.7.1 from the entropy e8f32e723decf4051aefac8e2c93c9c5b214313817cdb01a1494b917c8436b35
// with the passphrase "Señor", when Electrum-V2 mnemonics were normalized with NFKD only
const LEGACY_ENTROPY = 'e8f32e723decf4051aefac8e2c93c9c5b214313817cdb01a1494b917c8436b35';
const LEGACY_SEED_VECTORS: [string, string, string, string][] = [
  [
    'lección anís temor moho canica luz líquido rostro acoso regalo altar flota morsa burla imán paso freír asiento laico sutil tenaz roce dueño abrazo',
    'spanish', 'standard',
    '4c14728b560402566449735fbd53b82f16b7d9f9bc5a7c3ea40a4447ddc2ffba859d43cf15fd0dee8cf5216e5886a888ef807c6fd51f00e1aaef7e5819917ba0'
  ],
  [
    'ozono anís temor moho canica luz líquido rostro acoso regalo altar flota morsa burla imán paso freír asiento laico sutil tenaz roce dueño abrazo',
    'spanish', 'segwit',
    '403ea62f522248b826a3bec79a0c5307a6b36669daf5f0d692acbeda5b67aacd06db951f62e30eefab0626079349d14fe930a7ae8c6c03d9fd9582606ebf9f5b'
  ],
  [
    '松 因 鼻 综 走 遇 欧 冒 们 橡 二 皮 纷 什 督 绳 激 结 零 疾 纶 悉 紧 和',
    'chinese-simplified', 'standard',
    '6bb825fa611ef6cd223079d11ec0e26a7cd3240f82b39865c3da3151cce2aa6dae83900897187ef602999b5497075725d26eb31ca6893e476f7806b2901aeb0f'
  ],
  [
    '兰 由 鼻 综 走 遇 欧 冒 们 橡 二 皮 纷 什 督 绳 激 结 零 疾 纶 悉 紧 和',
    'chinese-simplified', 'segwit',
    'd83f061a6f7151dfef8ffd58c9d863228815118f4f8d1ff3a5425cbcc15afaca20a85d403748972b0699e7ede1b65513119af587f4651c073c1879f653c96ed8'
  ]
];

// Inputs and the output of python-hdwallet's ElectrumV2Mnemonic.normalize_text (Electrum's normalize_text)
const NORMALIZE_TEXT_VECTORS: [string, string][] = [
  ["  Pulm\u00f3n   \u00c1SPERO ", "pulmon aspero"],
  ["\u773c \u60b2 \u53db\u3000\u6539", "\u773c\u60b2\u53db\u6539"],
  ["Se\u00f1or \u00d1and\u00fa \u00dcber Stra\u00dfe", "senor nandu uber stra\u00dfe"],
  ["alm\u00edbar tibio superar vencer hacha peat\u00f3n pr\u00edncipe matar consejo polen veh\u00edculo odisea", "almibar tibio superar vencer hacha peaton principe matar consejo polen vehiculo odisea"],
  ["ara\u00f1a dif\u00edcil soluci\u00f3n t\u00e9rmino c\u00e1rcel", "arana dificil solucion termino carcel"],
  ["\u7ed9\u6211\u4e00\u4e9b\u6d4b\u8bd5\u5411\u91cf\u8c37\u6b4c", "\u7ed9\u6211\u4e00\u4e9b\u6d4b\u8bd5\u5411\u91cf\u8c37\u6b4c"],
  ["\uac00\ub098\ub2e4 \ub77c\ub9c8 \ubc14\uc0ac", "\u1100\u1161\u1102\u1161\u1103\u1161\u1105\u1161\u1106\u1161\u1107\u1161\u1109\u1161"],
  ["\u3072\u3089\u304c\u306a \u30ab\u30bf\u30ab\u30ca \uff8a\uff9d\uff76\uff78", "\u3072\u3089\u304b\u306a\u30ab\u30bf\u30ab\u30ca\u30cf\u30f3\u30ab\u30af"],
  ["\u0939\u093f\u0928\u094d\u0926\u0940 \u092a\u093e\u0920", "\u0939\u093f\u0928\u0926\u0940 \u092a\u093e\u0920"],
  ["\u0e44\u0e17\u0e22 \u0e20\u0e32\u0e29\u0e32", "\u0e44\u0e17\u0e22 \u0e20\u0e32\u0e29\u0e32"],
  ["x\u001cy\u001dz\u001e\u001fw\u0085v", "x y z w v"],
  ["a\ufeffb", "a\ufeffb"],
  ["\u00c5 \u03a9 \ufb01 \u334d \u2460", "a \u03c9 fi \u30e1\u30fc\u30c8\u30eb 1"],
  ["e\u0301 a\u0308 o\u0327\u0301", "e a o"],
  ["\u3000\u2003tabs\tand\nlines\r\n", "tabs and lines"],
  ["\u6f22 \u5b57 a \u6f22 b \u5b57", "\u6f22\u5b57 a \u6f22 b \u5b57"]
];

describe('ElectrumV2 normalization like Electrum', () => {

  it('matches the seeds of Electrum', () => {
    for (const [mnemonic, passphrase, mnemonicType, seed] of ELECTRUM_SEED_VECTORS) {
      expect(ElectrumV2Mnemonic.isValid(mnemonic, { mnemonicType })).toBe(true);
      expect(ElectrumV2Seed.fromMnemonic(mnemonic, { passphrase, mnemonicType })).toBe(seed);
      expect(ElectrumV2Seed.fromMnemonic(
        new ElectrumV2Mnemonic(mnemonic, { mnemonicType }), { passphrase, mnemonicType }
      )).toBe(seed);
    }
  });

  it('normalizes the mnemonic and passphrase like Electrum', () => {
    const [mnemonic, passphrase, mnemonicType, seed] = ELECTRUM_SEED_VECTORS[3];
    for (const form of ['NFC', 'NFKD']) {
      expect(ElectrumV2Seed.fromMnemonic(
        mnemonic.toUpperCase().replace(/ /g, '  ').normalize(form),
        { passphrase: (passphrase as string).toUpperCase().normalize(form), mnemonicType }
      )).toBe(seed);
    }

    expect(ElectrumV2Mnemonic.normalizeText('眼 悲 叛　改')).toBe('眼悲叛改');
    expect(ElectrumV2Mnemonic.normalizeText('  Pulmón   ÁSPERO ')).toBe('pulmon aspero');
    expect(() => ElectrumV2Seed.fromMnemonic(ELECTRUM_SEED_VECTORS[4][0], { mnemonicType: 'standard' }))
      .toThrow(MnemonicError);
  });

  it.each(NORMALIZE_TEXT_VECTORS)('normalizes %j like python-hdwallet', (text: string, normalized: string) => {
    expect(ElectrumV2Mnemonic.normalizeText(text)).toBe(normalized);
  });

  it('accepts a mnemonic that is also a valid BIP39 mnemonic, but never generates one', () => {
    // A segwit mnemonic from Electrum's tests (tests/test_commands.py, test_getprivatekeyforpath)
    const mnemonic = 'north rent dawn bunker hamster invest wagon market romance pig either squeeze';
    expect(BIP39Mnemonic.isValid(mnemonic)).toBe(true);

    expect(ElectrumV2Mnemonic.isValid(mnemonic, { mnemonicType: 'segwit' })).toBe(true);
    expect(ElectrumV2Mnemonic.isValid(mnemonic, { mnemonicType: 'standard' })).toBe(false);
    expect(new ElectrumV2Mnemonic(mnemonic, { mnemonicType: 'segwit' }).getMnemonic()).toBe(mnemonic);

    const entropy = ElectrumV2Mnemonic.decode(mnemonic, { mnemonicType: 'segwit' });
    expect(ElectrumV2Mnemonic.fromEntropy(entropy, 'english', { mnemonicType: 'segwit' })).not.toBe(mnemonic);
  });
});

describe('ElectrumV2 legacy option', () => {

  it.each(LEGACY_SEED_VECTORS)('opens %s like hdwallet v3.7.1', (mnemonic, language, mnemonicType, seed) => {
    const nfkd = mnemonic.normalize('NFKD');
    // The legacy option generates and opens them as before
    expect(ElectrumV2Mnemonic.fromEntropy(LEGACY_ENTROPY, language, { mnemonicType, legacy: true })).toBe(nfkd);
    expect(ElectrumV2Mnemonic.isValid(mnemonic, { mnemonicType, legacy: true })).toBe(true);
    expect(ElectrumV2Mnemonic.encode(
      ElectrumV2Mnemonic.decode(mnemonic, { mnemonicType, legacy: true }), language, { mnemonicType, legacy: true }
    )).toBe(nfkd);
    expect(ElectrumV2Seed.fromMnemonic(mnemonic, { passphrase: 'Señor', mnemonicType, legacy: true })).toBe(seed);

    // An ElectrumV2Mnemonic made with legacy: true carries it to the seed
    const legacyMnemonic = new ElectrumV2Mnemonic(mnemonic, { mnemonicType, legacy: true });
    expect(legacyMnemonic.getLegacy()).toBe(true);
    expect(ElectrumV2Seed.fromMnemonic(legacyMnemonic, { passphrase: 'Señor', mnemonicType })).toBe(seed);

    // Electrum's normalization gives a different mnemonic and seed for the same entropy
    expect(ElectrumV2Mnemonic.fromEntropy(LEGACY_ENTROPY, language, { mnemonicType })).not.toBe(nfkd);
    if (ElectrumV2Mnemonic.isValid(mnemonic, { mnemonicType })) {
      expect(ElectrumV2Seed.fromMnemonic(mnemonic, { passphrase: 'Señor', mnemonicType })).not.toBe(seed);
    } else {
      expect(() => ElectrumV2Seed.fromMnemonic(mnemonic, { passphrase: 'Señor', mnemonicType }))
        .toThrow('Invalid Electrum-V2 mnemonic words');
    }
  });

  it('opens a legacy mnemonic in HDWallet', () => {
    const [mnemonic, language, mnemonicType, seed] = LEGACY_SEED_VECTORS[2];

    let hdwallet = new HDWallet(Bitcoin, {
      hd: ElectrumV2HD, passphrase: 'Señor', mnemonicType
    }).fromMnemonic(new ElectrumV2Mnemonic(mnemonic, { mnemonicType, legacy: true }));
    expect(hdwallet.getLegacy()).toBe(true);
    expect(hdwallet.getSeed()).toBe(seed);
    expect(hdwallet.getAddress()).toBe('16THBnQrshZ8CbHefaaM3hbAMudNPujNGo');
    expect(hdwallet.getDump()['legacy']).toBe(true);

    hdwallet = new HDWallet(Bitcoin, {
      hd: ElectrumV2HD, language, passphrase: 'Señor', mnemonicType, legacy: true
    }).fromEntropy(new ElectrumV2Entropy(LEGACY_ENTROPY));
    expect(hdwallet.getMnemonic()).toBe(mnemonic.normalize('NFKD'));
    expect(hdwallet.getSeed()).toBe(seed);

    expect(() => new HDWallet(Bitcoin, { hd: ElectrumV2HD, legacy: 'yes' as any })).toThrow('Invalid Electrum-V2 legacy');
  });
});
