// SPDX-License-Identifier: MIT

import { HDWallet } from '../../src';
import { Bitcoin as Cryptocurrency } from '../../src/cryptocurrencies';
import { LNURLAuthDerivation } from '../../src/derivations';
import { BIP32HD } from '../../src/hds';
import { BIP39Seed } from '../../src/seeds';

const data = {
  name: 'LNURL-Auth',
  seed: '000102030405060708090a0b0c0d0e0f',
  hashingKey: {
    path: "m/138'/0",
    privateKey: '68febe924cddfedcbbbcf2e82e6c37cbd462630e13abc4a77255d23432d8cb18'
  },
  linkingKeys: [
    {
      domain: 'site.com',
      path: "m/138'/79655297'/2016792201/271330487/1364589443'",
      privateKey: '472d46801cf24027f1bc52cdcc606b53f3b519bd9d3df28e844e978e2f4b9d23',
      publicKey: '0202c2f917944d813fe4d10c90e274eed6e505b59e5d04c93f43606c68d6095b4c'
    },
    {
      domain: 'lnurl.fiatjaf.com',
      path: "m/138'/2065594378'/419202405/1379130842/1069395821",
      privateKey: '7d2ceb839216b41451712e852e00c34e510900ca736dedc2eefbbfc66578072a',
      publicKey: '032015210fa6fbd02a3ee7a9cadf391ad0af98246a43b7aac1f068df1c549c1210'
    }
  ]
};

const hdwallet: HDWallet = new HDWallet(Cryptocurrency, { hd: BIP32HD }).fromSeed(
  new BIP39Seed(data.seed)
);

// The wallet has one hashing key, at the m/138'/0 path
hdwallet.fromDerivation(new LNURLAuthDerivation());
const hashingKey: string = hdwallet.getPrivateKey() as string;

console.log(
  hdwallet.getPath() === data.hashingKey.path,
  hashingKey === data.hashingKey.privateKey, '\n'
);

for (const linkingKey of data.linkingKeys) {

  // Every service domain name has its own linking key
  const lnurlAuthDerivation: LNURLAuthDerivation = new LNURLAuthDerivation({
    hashingKey: hashingKey, domain: linkingKey.domain
  });
  console.log(lnurlAuthDerivation.getPath() === linkingKey.path);

  hdwallet.updateDerivation(lnurlAuthDerivation);

  console.log(
    hdwallet.getPath() === linkingKey.path,
    hdwallet.getPrivateKey() === linkingKey.privateKey,
    hdwallet.getPublicKey() === linkingKey.publicKey, '\n'
  );

  console.log('Domain:', linkingKey.domain);
  console.log('Path:', hdwallet.getPath());
  console.log('Linking Private Key:', hdwallet.getPrivateKey());
  console.log('Linking Public Key:', hdwallet.getPublicKey(), '\n');
}
