// SPDX-License-Identifier: MIT

import { HDWallet } from '../../src';
import { Bitcoin } from '../../src/cryptocurrencies';
import { DERIVATIONS, LNURLAuthDerivation } from '../../src/derivations';
import { DerivationError } from '../../src/exceptions';
import { BIP32HD } from '../../src/hds';
import { BIP39Seed } from '../../src/seeds';

const data = (require('../data/json/derivations.json') as any)['LNURL-Auth'];

describe('LNURLAuthDerivation', () => {

  it('derives the hashing key and linking key paths', () => {
    expect(DERIVATIONS.getDerivationClass(data['default']['name'])).toBe(LNURLAuthDerivation);

    let derivation = new LNURLAuthDerivation();
    expect(derivation.getName()).toBe(data['default']['name']);
    expect(derivation.getPurpose()).toBe(data['default']['purpose']);
    expect(derivation.getPath()).toBe(data['default']['path']);
    expect(derivation.getIndexes()).toEqual(data['default']['indexes']);
    expect(derivation.getDepth()).toBe(data['default']['depth']);
    expect(LNURLAuthDerivation.getHashingKeyPath()).toBe(data['default']['path']);

    // Test vector of the LUD-05 specification
    derivation = new LNURLAuthDerivation({
      hashingKey: data['lud-05']['hashing-key'], domain: data['lud-05']['domain']
    });
    expect(derivation.getIndexes().slice(1)).toEqual(data['lud-05']['path-suffix']);
    expect(derivation.getPath()).toBe(data['lud-05']['path']);

    for (const from of data['from']) {
      derivation = new LNURLAuthDerivation({ hashingKey: data['hashing-key'], domain: from['domain'] });
      expect(derivation.getPath()).toBe(from['path']);
      expect(derivation.getIndexes()).toEqual(from['indexes']);
      expect(derivation.getDepth()).toBe(from['depth']);

      expect(new LNURLAuthDerivation().fromHashingKey(
        Buffer.from(data['hashing-key'], 'hex'), from['domain']
      ).getPath()).toBe(from['path']);

      derivation = new LNURLAuthDerivation({ path: from['path'] });
      expect(derivation.getIndexes()).toEqual(from['indexes']);

      derivation.clean();
      expect(derivation.getPath()).toBe(data['default']['path']);
      expect(derivation.getIndexes()).toEqual(data['default']['indexes']);
    }
  });

  it('rejects bad arguments', () => {
    expect(() => new LNURLAuthDerivation({ path: "m/44'/0" })).toThrow('Bad LNURL-auth derivation purpose');
    expect(() => new LNURLAuthDerivation({
      hashingKey: data['hashing-key'], domain: 'site.com', path: data['default']['path']
    })).toThrow("Path can't be used together with hashing key and domain");
    expect(() => new LNURLAuthDerivation({ domain: 'site.com' })).toThrow('Bad hashing key instance');
    expect(() => new LNURLAuthDerivation({ hashingKey: data['hashing-key'] })).toThrow('Bad domain instance');
    expect(() => new LNURLAuthDerivation({ hashingKey: data['hashing-key'], domain: '' })).toThrow('Domain name is required');
    expect(() => new LNURLAuthDerivation({ hashingKey: 'FAKE_HASHING_KEY', domain: 'site.com' }))
      .toThrow('Bad hashing key, it must be a hex string or bytes');
    expect(() => new LNURLAuthDerivation({ hashingKey: data['hashing-key'].slice(2), domain: 'site.com' }))
      .toThrow('Bad hashing key length');
    expect(DerivationError).toBeDefined();
  });

  it('derives the linking keys of a wallet', () => {
    const hdwallet = new HDWallet(Bitcoin, { hd: BIP32HD }).fromSeed(
      new BIP39Seed(data['seed'])
    ).fromDerivation(new LNURLAuthDerivation());
    const hashingKey = hdwallet.getPrivateKey() as string;
    expect(hashingKey).toBe(data['hashing-key']);

    for (const from of data['from']) {
      hdwallet.updateDerivation(new LNURLAuthDerivation({ hashingKey, domain: from['domain'] }));
      expect(hdwallet.getPath()).toBe(from['path']);
      expect(hdwallet.getPrivateKey()).toBe(from['private-key']);
      expect(hdwallet.getPublicKey()).toBe(from['public-key']);

      const dumps = hdwallet.getDumps(['root']);
      expect(dumps.length).toBe(1);
      expect(dumps[0]['at']['path']).toBe(from['path']);
      expect(dumps[0]['public-key']).toBe(from['public-key']);
    }

    hdwallet.cleanDerivation();
    expect(hdwallet.getPath()).toBe(data['default']['path']);
  });
});
