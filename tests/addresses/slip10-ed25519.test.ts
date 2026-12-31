// SPDX-License-Identifier: MIT

import {
  ADDRESSES,
  AlgorandAddress,
  AptosAddress,
  MultiversXAddress,
  NearAddress,
  SolanaAddress,
  StellarAddress,
  TezosAddress,
  TheOpenNetworkAddress,
  SuiAddress
} from '../../src/addresses';

const rawVectors = require('../data/json/addresses.json') as {
  ['SLIP10-Ed25519']: {
    ['public-key']: string;
    addresses: {
      Algorand: { name: string; encode: string; decode: string };
      MultiversX: { name: string; encode: string; decode: string };
      Solana: { name: string; encode: string; decode: string };
      Stellar: { name: string; encode: string; decode: string };
      Tezos: { name: string; encode: string; decode: string };
      ['The-Open-Network']: { name: string; encode: string; decode: string };
      Sui: { name: string; encode: string; decode: string };
      Aptos: { name: string; encode: string; decode: string };
      Near: { name: string; encode: string; decode: string };
    };
  };
};

describe("SLIP10-Ed25519 based address encoders", () => {
  const group = rawVectors['SLIP10-Ed25519'];
  const pub = group['public-key'];
  const { Algorand, MultiversX, Solana, Stellar, Tezos, Sui, Aptos, Near } = group.addresses;
  const TheOpenNetwork = group.addresses['The-Open-Network'];

  // ---- Algorand ----
  describe("AlgorandAddress", () => {
    it("has the correct name", () => {
      expect(AlgorandAddress.getName()).toBe(Algorand.name);
    });

    it("encodes/decodes correctly", () => {
      expect(AlgorandAddress.encode(pub)).toBe(Algorand.encode);
      expect(AlgorandAddress.decode(Algorand.encode)).toBe(Algorand.decode);
    });

    it("registry returns same class and works identically", () => {
      const RegistryClass = ADDRESSES.getAddressClass(Algorand.name);
      expect(RegistryClass).toBe(AlgorandAddress);
      expect((RegistryClass as any).encode(pub)).toBe(Algorand.encode);
      expect((RegistryClass as any).decode(Algorand.encode)).toBe(Algorand.decode);
    });
  });

  // ---- MultiversX ----
  describe("MultiversXAddress", () => {
    it("has the correct name", () => {
      expect(MultiversXAddress.getName()).toBe(MultiversX.name);
    });

    it("encodes/decodes correctly", () => {
      expect(MultiversXAddress.encode(pub)).toBe(MultiversX.encode);
      expect(MultiversXAddress.decode(MultiversX.encode)).toBe(MultiversX.decode);
    });

    it("registry returns same class and works identically", () => {
      const RegistryClass = ADDRESSES.getAddressClass(MultiversX.name);
      expect(RegistryClass).toBe(MultiversXAddress);
      expect((RegistryClass as any).encode(pub)).toBe(MultiversX.encode);
      expect((RegistryClass as any).decode(MultiversX.encode)).toBe(MultiversX.decode);
    });
  });

  // ---- Solana ----
  describe("SolanaAddress", () => {
    it("has the correct name", () => {
      expect(SolanaAddress.getName()).toBe(Solana.name);
    });

    it("encodes/decodes correctly", () => {
      expect(SolanaAddress.encode(pub)).toBe(Solana.encode);
      expect(SolanaAddress.decode(Solana.encode)).toBe(Solana.decode);
    });

    it("registry returns same class and works identically", () => {
      const RegistryClass = ADDRESSES.getAddressClass(Solana.name);
      expect(RegistryClass).toBe(SolanaAddress);
      expect((RegistryClass as any).encode(pub)).toBe(Solana.encode);
      expect((RegistryClass as any).decode(Solana.encode)).toBe(Solana.decode);
    });
  });

  // ---- Stellar ----
  describe("StellarAddress", () => {
    it("has the correct name", () => {
      expect(StellarAddress.getName()).toBe(Stellar.name);
    });

    it("encodes/decodes correctly", () => {
      expect(StellarAddress.encode(pub)).toBe(Stellar.encode);
      expect(StellarAddress.decode(Stellar.encode)).toBe(Stellar.decode);
    });

    it("registry returns same class and works identically", () => {
      const RegistryClass = ADDRESSES.getAddressClass(Stellar.name);
      expect(RegistryClass).toBe(StellarAddress);
      expect((RegistryClass as any).encode(pub)).toBe(Stellar.encode);
      expect((RegistryClass as any).decode(Stellar.encode)).toBe(Stellar.decode);
    });
  });

  // ---- Tezos ----
  describe("TezosAddress", () => {
    it("has the correct name", () => {
      expect(TezosAddress.getName()).toBe(Tezos.name);
    });

    it("encodes/decodes correctly", () => {
      expect(TezosAddress.encode(pub)).toBe(Tezos.encode);
      expect(TezosAddress.decode(Tezos.encode)).toBe(Tezos.decode);
    });

    it("registry returns same class and works identically", () => {
      const RegistryClass = ADDRESSES.getAddressClass(Tezos.name);
      expect(RegistryClass).toBe(TezosAddress);
      expect((RegistryClass as any).encode(pub)).toBe(Tezos.encode);
      expect((RegistryClass as any).decode(Tezos.encode)).toBe(Tezos.decode);
    });
  });

  // ---- The-Open-Network ----
  describe("TheOpenNetworkAddress", () => {
    it("has the correct name", () => {
      expect(TheOpenNetworkAddress.getName()).toBe(TheOpenNetwork.name);
    });

    it("encodes/decodes correctly", () => {
      expect(TheOpenNetworkAddress.encode(pub)).toBe(TheOpenNetwork.encode);
      expect(TheOpenNetworkAddress.decode(TheOpenNetwork.encode)).toBe(TheOpenNetwork.decode);
    });

    it("registry returns same class and works identically", () => {
      const RegistryClass = ADDRESSES.getAddressClass(TheOpenNetwork.name);
      expect(RegistryClass).toBe(TheOpenNetworkAddress);
      expect((RegistryClass as any).encode(pub)).toBe(TheOpenNetwork.encode);
      expect((RegistryClass as any).decode(TheOpenNetwork.encode)).toBe(TheOpenNetwork.decode);
    });
  });

  // ---- Sui ----
  describe("SuiAddress", () => {
    it("has the correct name", () => {
      expect(SuiAddress.getName()).toBe(Sui.name);
    });

    it("encodes/decodes correctly", () => {
      expect(SuiAddress.encode(pub)).toBe(Sui.encode);
      expect(SuiAddress.decode(Sui.encode)).toBe(Sui.decode);
    });

    it("registry returns same class and works identically", () => {
      const RegistryClass = ADDRESSES.getAddressClass(Sui.name);
      expect(RegistryClass).toBe(SuiAddress);
      expect((RegistryClass as any).encode(pub)).toBe(Sui.encode);
      expect((RegistryClass as any).decode(Sui.encode)).toBe(Sui.decode);
    });
  });

  // ---- Aptos ----
  describe("AptosAddress", () => {
    it("has the correct name", () => {
      expect(AptosAddress.getName()).toBe(Aptos.name);
    });

    it("encodes/decodes correctly", () => {
      expect(AptosAddress.encode(pub)).toBe(Aptos.encode);
      expect(AptosAddress.decode(Aptos.encode)).toBe(Aptos.decode);
    });

    it("registry returns same class and works identically", () => {
      const RegistryClass = ADDRESSES.getAddressClass(Aptos.name);
      expect(RegistryClass).toBe(AptosAddress);
      expect((RegistryClass as any).encode(pub)).toBe(Aptos.encode);
      expect((RegistryClass as any).decode(Aptos.encode)).toBe(Aptos.decode);
    });

    it("keeps the leading zeros, like the official aptos-sdk", () => {
      for (const [publicKey, address] of [
        ['42a7cbe55b06f2e541aa9c5238fa61b858135156335deb057f1e45972d065b4a', '0x0561a326d10def25bf9baa06475eaea10a8091d6f17236a7d5eb7356d988a069'],
        ['7cd91bd3e94ce2cf4d5c6126be7934ce4cef6ea66b51387490642a36fc08fa6a', '0x0388810c20163f8744eb4407176efb9aadbee3b295a171a46feeb8251cb16d4b']
      ]) {
        expect(AptosAddress.encode(publicKey)).toBe(address);
        expect(AptosAddress.decode(address)).toBe(address.slice(2));
        // Addresses without the leading zeros, as in earlier versions
        expect(AptosAddress.decode('0x' + address.slice(2).replace(/^0+/, ''))).toBe(address.slice(2));
      }
    });
  });

  // ---- Near ----
  describe("NearAddress", () => {
    it("has the correct name", () => {
      expect(NearAddress.getName()).toBe(Near.name);
    });

    it("encodes/decodes correctly", () => {
      expect(NearAddress.encode(pub)).toBe(Near.encode);
      expect(NearAddress.decode(Near.encode)).toBe(Near.decode);
    });

    it("registry returns same class and works identically", () => {
      const RegistryClass = ADDRESSES.getAddressClass(Near.name);
      expect(RegistryClass).toBe(NearAddress);
      expect((RegistryClass as any).encode(pub)).toBe(Near.encode);
      expect((RegistryClass as any).decode(Near.encode)).toBe(Near.decode);
    });
  });
});

describe('Sui and Aptos decode reject invalid addresses', () => {
  it.each([
    '0x' + 'z'.repeat(64),
    '0x' + 'g'.repeat(64),
    '0xdff86ae2063acd23c139b94598d8b4b7347bd9794c301bbaeeea12fe6b33017!'
  ])('Sui rejects %s', (address) => {
    expect(() => SuiAddress.decode(address)).toThrow();
  });

  it.each([
    '0x',
    '0xzz',
    '0x007d39ce271d420c8ae8fe93c07a2fbbfa733eec1c6d1fa4899058cbd48c433z',
    '0x' + '0'.repeat(65)
  ])('Aptos rejects %s', (address) => {
    expect(() => AptosAddress.decode(address)).toThrow();
  });

  it('Aptos still decodes the short form 0x1', () => {
    expect(AptosAddress.decode('0x1')).toBe('0'.repeat(63) + '1');
  });
});

describe('Near decode rejects non-hex addresses', () => {
  const vectors = require('../data/json/addresses.json');
  const NEAR: string = vectors['SLIP10-Ed25519'].addresses.Near.encode;

  it.each([' ', '\n', '\t'])('rejects whitespace %j', (ws) => {
    expect(() => NearAddress.decode(NEAR + ws)).toThrow();
    expect(() => NearAddress.decode(NEAR.slice(0, 2) + ws + NEAR.slice(2))).toThrow();
  });

  it('rejects non-hex characters', () => {
    expect(() => NearAddress.decode(NEAR.slice(0, -2) + 'zz')).toThrow();
  });
});
