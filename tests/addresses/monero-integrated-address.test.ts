// SPDX-License-Identifier: MIT

import { MoneroAddress } from '../../src/addresses';
import { MoneroDerivation } from '../../src/derivations';
import { AddressError, BaseError, DerivationError } from '../../src/exceptions';
import { MoneroHD } from '../../src/hds';
import { bytesToString } from '../../src/utils';

const monero = (require('../data/json/hds.json') as any)['Monero'];
const ZERO: string = bytesToString(new Uint8Array(8));

describe('Monero integrated address', () => {

  it('decodes an integrated address', () => {
    const address: string = monero['integrated-address'];
    const paymentID: string = monero['payment-id'];
    const zeroPaymentID: string = bytesToString(new Uint8Array(8));

    expect(MoneroAddress.decode(address, { addressType: 'integrated', paymentID: paymentID })).toEqual(
      [monero['spend-public-key'], monero['view-public-key']]
    );

    expect(() => MoneroAddress.decode(address, { addressType: 'integrated' })).toThrow('Invalid payment ID');

    let error: any;
    try {
      MoneroAddress.decode(address, { addressType: 'integrated', paymentID: zeroPaymentID });
    } catch (e) {
      error = e;
    }
    expect(error).toBeInstanceOf(BaseError);
    expect(error.message).toContain(zeroPaymentID);
    expect(error.message).toContain(paymentID);
  });

  it('rejects an address of the wrong length', () => {
    // A standard version byte followed by a payment id, and an integrated version byte without one
    expect(() => MoneroAddress.decode(MoneroAddress.encode({
      spendPublicKey: monero['spend-public-key'], viewPublicKey: monero['view-public-key']
    }, { paymentID: ZERO }))).toThrow(AddressError);
    expect(() => MoneroAddress.decode(MoneroAddress.encode({
      spendPublicKey: monero['spend-public-key'], viewPublicKey: monero['view-public-key']
    }, { addressType: 'integrated' }), { addressType: 'integrated', paymentID: ZERO })).toThrow('Invalid length');
  });

  it.each([
    [0, undefined], [undefined, 0], [1, undefined], [undefined, 1]
  ] as [number | undefined, number | undefined][])('getSubAddress(%p, %p) requires both indexes', (minor, major) => {
    const hd = new MoneroHD().fromSeed(monero['seed']).fromDerivation(
      new MoneroDerivation({ minor: 1, major: 0 })
    ) as MoneroHD;
    expect(() => hd.getSubAddress(minor, major)).toThrow(DerivationError);
    expect(() => hd.getSubAddress(minor, major)).toThrow('Both minor and major indexes are required');
  });
});
