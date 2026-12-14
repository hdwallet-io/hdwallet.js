// SPDX-License-Identifier: MIT

import { Bitcoin, Ethereum, Solana, Litecoin } from '@hdwallet/core/cryptocurrencies';
import { encode, checkEncode } from '@hdwallet/core/libs/base58';
import { getChecksum } from '@hdwallet/core/crypto';

import { BIP38, BIP38Error, CryptocurrencyError, NetworkError, PassphraseError, WIFError } from '../src';
import values from './data/values.json';

// The BIP38 passphrase scrypt (N=16384, r=8, p=8) takes a while in pure JavaScript
jest.setTimeout(300_000);

describe('BIP38', () => {

  describe('intermediateCode', () => {
    it.each(values.intermediate_code)('creates $intermediate_passphrase', (vector) => {
      const code = BIP38.intermediateCodeSync(vector.passphrase, {
        lot: vector.lot ?? undefined, sequence: vector.sequence ?? undefined, ownerSalt: vector.owner_salt
      });
      expect(code).toBe(vector.intermediate_passphrase);
    });

    it('resolves the same code asynchronously and reports progress', async () => {
      const vector = values.intermediate_code[1];
      const progress: number[] = [];
      const code = await BIP38.intermediateCode(vector.passphrase, {
        lot: vector.lot!, sequence: vector.sequence!, ownerSalt: vector.owner_salt, onProgress: (value) => progress.push(value)
      });
      expect(code).toBe(vector.intermediate_passphrase);
      expect(progress.length).toBeGreaterThan(0);
      expect(progress[progress.length - 1]).toBe(1);
    });

    it('makes a random owner salt when none is given', () => {
      const options = { N: 1024, r: 1, p: 1 };
      const first = BIP38.intermediateCodeSync('MOLON LABE', options);
      expect(first.startsWith('passphrase')).toBe(true);
      expect(BIP38.intermediateCodeSync('MOLON LABE', options)).not.toBe(first);
    });

    it('rejects a bad owner salt, lot or sequence', () => {
      const fast = { N: 1024, r: 1, p: 1 };
      expect(() => BIP38.intermediateCodeSync('x', { ...fast, ownerSalt: 'd7eb' })).toThrow(BIP38Error);
      expect(() => BIP38.intermediateCodeSync('x', { ...fast, ownerSalt: 'd7ebe42c' })).toThrow('non lot/sequence');
      expect(() => BIP38.intermediateCodeSync('x', { ...fast, lot: 100000 })).toThrow('Both lot & sequence are required');
      expect(() => BIP38.intermediateCodeSync('x', { ...fast, lot: 99999, sequence: 1 })).toThrow('Invalid lot');
      expect(() => BIP38.intermediateCodeSync('x', { ...fast, lot: 100000, sequence: 4096 })).toThrow('Invalid sequence');
    });
  });

  describe('encrypt', () => {
    it.each(values.encrypt)('encrypts $wif on $network', (vector) => {
      const bip38 = new BIP38(Bitcoin, vector.network);
      expect(bip38.encryptSync(vector.wif, vector.passphrase)).toBe(vector.encrypted_wif);
      expect(() => bip38.encryptSync(vector.wif, vector.passphrase, { network: 'FAKE_NETWORK' })).toThrow(NetworkError);
    });

    it('resolves the same key asynchronously', async () => {
      const vector = values.encrypt[0];
      await expect(new BIP38(Bitcoin, vector.network).encrypt(vector.wif, vector.passphrase)).resolves.toBe(vector.encrypted_wif);
    });

    it('rejects a WIF of another network or with a bad checksum', () => {
      const bip38 = new BIP38(Bitcoin, 'mainnet');
      // A testnet WIF on mainnet
      expect(() => bip38.encryptSync(values.encrypt[1].wif, 'x', { N: 1024, r: 1, p: 1 })).toThrow(WIFError);
      const wif = values.encrypt[0].wif;
      const broken = wif.slice(0, -1) + (wif.endsWith('R') ? 'S' : 'R');
      expect(() => bip38.encryptSync(broken, 'x', { N: 1024, r: 1, p: 1 })).toThrow(WIFError);
    });
  });

  describe('createNewEncryptedWIF', () => {
    it.each(values.create_new_encrypted_wif)('creates $encrypted_wif', (vector) => {
      const bip38 = new BIP38(Bitcoin, 'mainnet');
      const created = bip38.createNewEncryptedWIF(vector.intermediate_passphrase, vector.wif_type as any, { seed: vector.seed });
      expect(created.encryptedWIF).toBe(vector.encrypted_wif);
      expect(created.confirmationCode).toBe(vector.confirmation_code);
      expect(created.publicKey).toBe(vector.public_key);
      expect(created.publicKeyType).toBe(vector.public_key_type);
      expect(created.address).toBe(vector.address);
      expect(created.seed).toBe(vector.seed);

      expect(() => bip38.createNewEncryptedWIF('FAKE_PASSPHRASE', vector.wif_type as any, { seed: vector.seed })).toThrow(PassphraseError);
      expect(() => bip38.createNewEncryptedWIF(
        vector.intermediate_passphrase, vector.wif_type as any, { seed: vector.seed, network: 'FAKE_NETWORK' }
      )).toThrow(NetworkError);
    });

    it('makes a random seed when none is given, and rejects an unknown WIF type', () => {
      const bip38 = new BIP38(Bitcoin);
      const intermediate = values.create_new_encrypted_wif[0].intermediate_passphrase;
      const created = bip38.createNewEncryptedWIF(intermediate);
      expect(created.seed).toHaveLength(48);
      expect(created.publicKeyType).toBe('uncompressed');
      expect(() => bip38.createNewEncryptedWIF(intermediate, 'wif-segwit' as any)).toThrow(WIFError);
    });
  });

  describe('confirmCode', () => {
    it.each(values.confirm_code)('confirms $address', (vector) => {
      const bip38 = new BIP38(Bitcoin, 'mainnet');
      const confirmed = bip38.confirmCodeSync(vector.passphrase, vector.confirmation_code, { detail: true });
      expect(confirmed).toEqual({
        publicKey: vector.public_key,
        publicKeyType: vector.public_key_type,
        address: vector.address,
        lot: vector.lot,
        sequence: vector.sequence
      });
      expect(() => bip38.confirmCodeSync(vector.passphrase, vector.confirmation_code, { network: 'FAKE_NETWORK' })).toThrow(NetworkError);
      expect(() => bip38.confirmCodeSync(vector.passphrase, 'FAKE_CONFIRMATION_CODE')).toThrow(BIP38Error);
    });

    it('returns only the address without detail, and rejects a wrong passphrase', async () => {
      const vector = values.confirm_code[0];
      const bip38 = new BIP38(Bitcoin, 'mainnet');
      await expect(bip38.confirmCode(vector.passphrase, vector.confirmation_code)).resolves.toBe(vector.address);
      await expect(bip38.confirmCode('FAKE_PASSPHRASE', vector.confirmation_code)).rejects.toThrow(PassphraseError);
    });
  });

  describe('decrypt', () => {
    it.each(values.decrypt)('decrypts $encrypted_wif on $network', (vector) => {
      const bip38 = new BIP38(Bitcoin, vector.network);
      const decrypted = bip38.decryptSync(vector.encrypted_wif, vector.passphrase, { detail: true });
      expect(decrypted).toEqual({
        wif: vector.wif,
        privateKey: vector.private_key,
        wifType: vector.wif_type,
        publicKey: vector.public_key,
        publicKeyType: vector.public_key_type,
        seed: vector.seed,
        address: vector.address,
        lot: vector.lot,
        sequence: vector.sequence
      });
      expect(() => bip38.decryptSync(vector.encrypted_wif, vector.passphrase, { network: 'FAKE_NETWORK' })).toThrow(NetworkError);
    });

    it('returns only the WIF without detail, asynchronously too', async () => {
      const plain = values.decrypt[0];
      const ec = values.decrypt.find((vector) => vector.seed !== null)!;
      await expect(new BIP38(Bitcoin, plain.network).decrypt(plain.encrypted_wif, plain.passphrase)).resolves.toBe(plain.wif);
      expect(new BIP38(Bitcoin, ec.network).decryptSync(ec.encrypted_wif, ec.passphrase)).toBe(ec.wif);
    });

    it('rejects a wrong passphrase and a malformed key', () => {
      const bip38 = new BIP38(Bitcoin, 'mainnet');
      const vector = values.decrypt[0];
      expect(() => bip38.decryptSync(vector.encrypted_wif, 'FAKE_PASSPHRASE')).toThrow(PassphraseError);
      expect(() => bip38.decryptSync('6PRVWUbkzzsbcVac2qwfssoUJAN1Xhrg6bNk8J7Nzm5H7kx', vector.passphrase)).toThrow(WIFError);
    });
  });

  describe('EC multiply round trip', () => {
    // A lighter scrypt keeps this fast; the same cost has to be used for every step
    const fast = { N: 1024, r: 1, p: 1 };

    it.each([
      ['wif', false], ['wif', true], ['wif-compressed', false], ['wif-compressed', true]
    ] as const)('creates, confirms and decrypts a %s key (lot & sequence: %s)', (wifType, lotAndSequence) => {
      const bip38 = new BIP38(Bitcoin, 'mainnet');
      const code = BIP38.intermediateCodeSync('MOLON LABE', lotAndSequence ? { ...fast, lot: 567885, sequence: 4095 } : fast);
      const created = bip38.createNewEncryptedWIF(code, wifType);
      const publicKeyType = wifType === 'wif' ? 'uncompressed' : 'compressed';
      expect(created.publicKeyType).toBe(publicKeyType);

      const lot = lotAndSequence ? 567885 : null;
      const sequence = lotAndSequence ? 4095 : null;
      expect(bip38.confirmCodeSync('MOLON LABE', created.confirmationCode, { ...fast, detail: true })).toEqual({
        publicKey: created.publicKey, publicKeyType, address: created.address, lot, sequence
      });
      const decrypted = bip38.decryptSync(created.encryptedWIF, 'MOLON LABE', { ...fast, detail: true });
      expect(decrypted).toMatchObject({
        wifType, publicKey: created.publicKey, publicKeyType, seed: created.seed, address: created.address, lot, sequence
      });
      expect(() => bip38.decryptSync(created.encryptedWIF, 'molon labe', fast)).toThrow(PassphraseError);
    });

    it('creates a key for another network than the instance one', () => {
      const bip38 = new BIP38(Bitcoin, 'mainnet');
      const created = bip38.createNewEncryptedWIF(BIP38.intermediateCodeSync('MOLON LABE', fast), 'wif-compressed', { network: 'testnet' });
      expect(created.address).toMatch(/^[mn]/);
      expect(bip38.decryptSync(created.encryptedWIF, 'MOLON LABE', { ...fast, network: 'testnet' })).toMatch(/^c/);
    });
  });

  describe('malformed input', () => {
    const bip38 = new BIP38(Bitcoin, 'mainnet');
    const fast = { N: 1024, r: 1, p: 1 };
    const bytes = (...parts: number[][]): Uint8Array => new Uint8Array(parts.flat());
    const withChecksum = (data: Uint8Array): string => encode(new Uint8Array([...data, ...getChecksum(data)]));

    it('rejects an intermediate code with the wrong length or magic', () => {
      expect(() => bip38.createNewEncryptedWIF(checkEncode(bytes(Array(20).fill(1))))).toThrow('Invalid intermediate passphrase length');
      expect(() => bip38.createNewEncryptedWIF(checkEncode(bytes(Array(49).fill(1))))).toThrow('Invalid magic');
    });

    it('rejects a confirmation code with the wrong length or prefix', () => {
      expect(() => bip38.confirmCodeSync('x', checkEncode(bytes(Array(20).fill(1))), fast)).toThrow('Invalid confirmation code length');
      expect(() => bip38.confirmCodeSync('x', checkEncode(bytes(Array(51).fill(1))), fast)).toThrow('Invalid confirmation code prefix');
    });

    it('rejects an encrypted WIF with an unknown prefix or flag', () => {
      expect(() => bip38.decryptSync(withChecksum(bytes([0x01, 0x44], Array(37).fill(1))), 'x', fast)).toThrow('Invalid prefix');
      expect(() => bip38.decryptSync(withChecksum(bytes([0x01, 0x42, 0x00], Array(36).fill(1))), 'x', fast)).toThrow('Invalid flag');
    });

    it('rejects a WIF with the wrong length', () => {
      expect(() => bip38.encryptSync(checkEncode(bytes([0x80], Array(31).fill(1))), 'x', fast)).toThrow('Invalid Wallet Import Format (WIF) length');
    });

    it('rejects a wrong passphrase on an EC-multiplied key', () => {
      const ec = values.decrypt.find((vector) => vector.seed !== null && vector.network === 'mainnet')!;
      expect(() => bip38.decryptSync(ec.encrypted_wif, 'FAKE_PASSPHRASE')).toThrow(PassphraseError);
    });
  });

  describe('constructor', () => {
    it('accepts BIP38 cryptocurrencies and their networks', () => {
      expect(new BIP38(Bitcoin).network).toBe('mainnet');
      expect(new BIP38(Bitcoin, 'TESTNET').network).toBe('testnet');
      expect(new BIP38(Litecoin).networks).toContain('mainnet');
    });

    it('rejects cryptocurrencies without BIP38 and unknown networks', () => {
      expect(() => new BIP38(Ethereum)).toThrow(CryptocurrencyError);
      expect(() => new BIP38(Solana)).toThrow(CryptocurrencyError);
      expect(() => new BIP38({} as any)).toThrow(CryptocurrencyError);
      expect(() => new BIP38(Bitcoin, 'FAKE_NETWORK')).toThrow(NetworkError);
    });
  });
});
