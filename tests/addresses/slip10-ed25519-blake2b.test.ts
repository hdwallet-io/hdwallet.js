// SPDX-License-Identifier: MIT

import { ADDRESSES, NanoAddress } from '../../src/addresses';

const rawVectors = require('../data/json/addresses.json') as {
  ['SLIP10-Ed25519-Blake2b']: {
    ['public-key']: string;
    addresses: {
      Nano: { name: string; encode: string; decode: string };
    };
  };
};

describe("NanoAddress (SLIP10-Ed25519-Blake2b)", () => {
  const group = rawVectors['SLIP10-Ed25519-Blake2b'];
  const pub = group['public-key'];
  const { Nano } = group.addresses;

  it("has the correct name", () => {
    expect(NanoAddress.getName()).toBe(Nano.name);
  });

  it("encodes/decodes correctly", () => {
    expect(NanoAddress.encode(pub)).toBe(Nano.encode);
    expect(NanoAddress.decode(Nano.encode)).toBe(Nano.decode);
  });

  // --- registry (getAddressClass) ---
  it("registry returns the same class and works identically", () => {
    const RegistryClass = ADDRESSES.getAddressClass(Nano.name);
    expect(RegistryClass).toBe(NanoAddress);
    expect((RegistryClass as any).encode(pub)).toBe(Nano.encode);
    expect((RegistryClass as any).decode(Nano.encode)).toBe(Nano.decode);
  });
});
describe("NanoAddress decode (legacy prefix & padding)", () => {
  const { Nano } = rawVectors['SLIP10-Ed25519-Blake2b'].addresses;
  // Nano genesis account, as published in the Nano docs (legacy "xrb_" form)
  const GENESIS_ADDRESS = 'xrb_3t6k35gi95xu6tergt6p69ck76ogmitsa8mnijtpxm9fkcm736xtoncuohr3';
  const GENESIS_PUBLIC_KEY = 'e89208dd038fbb269987689621d52292ae9c35941a7484756ecced92a65093ba';

  it("decodes the legacy xrb_ prefix to the same public key", () => {
    expect(NanoAddress.decode('xrb_' + Nano.encode.slice('nano_'.length))).toBe(Nano.decode);
    expect(NanoAddress.decode(GENESIS_ADDRESS)).toBe(GENESIS_PUBLIC_KEY);
    expect(NanoAddress.encode('00' + GENESIS_PUBLIC_KEY)).toBe('nano_' + GENESIS_ADDRESS.slice('xrb_'.length));
  });

  it("rejects nonzero padding bits", () => {
    expect(Nano.encode['nano_'.length]).toBe('1');
    // "4" keeps the low bit of "1" (so the key and checksum still match) but sets a padding bit
    expect(() => NanoAddress.decode('nano_4' + Nano.encode.slice('nano_'.length + 1))).toThrow('Invalid padding');
    expect(() => NanoAddress.decode('xrb_4' + Nano.encode.slice('nano_'.length + 1))).toThrow('Invalid padding');
    // Every first character other than "1" and "3" sets a padding bit
    const genesis = 'nano_' + GENESIS_ADDRESS.slice('xrb_'.length);
    for (const char of NanoAddress.alphabet) {
      if ('13'.includes(char)) continue;
      expect(() => NanoAddress.decode('nano_' + char + genesis.slice('nano_'.length + 1))).toThrow();
    }
  });

  it("rejects other prefixes", () => {
    for (const prefix of ['xno_', 'XRB_', 'nano-', 'xrb-']) {
      expect(() => NanoAddress.decode(prefix + Nano.encode.slice('nano_'.length))).toThrow('Invalid prefix');
    }
  });
});
