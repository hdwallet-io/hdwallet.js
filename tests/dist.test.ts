// SPDX-License-Identifier: MIT

// The browser builds in dist/ (npm run dist): the UMD build loaded like a <script> tag, and the ESM build imported
// like <script type="module">, each deriving the Bitcoin address of a known mnemonic

import { readFileSync } from 'fs';
import { join } from 'path';
import { pathToFileURL } from 'url';
import { spawnSync } from 'child_process';

const DIST = join(__dirname, '..', 'dist');
const MNEMONIC = 'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about';
// m/44'/0'/0'/0/0, the default path of Bitcoin
const ADDRESS = '1LqBGSKuX5yYUonjxT5qGfpUsXKYYWeabA';

describe('dist UMD build', () => {

  it.each(['hdwallet.umd.js', 'hdwallet.umd.min.js'])('%s sets window.hdwallet and works', (file: string) => {
    const code = readFileSync(join(DIST, file), 'utf8');
    const global = globalThis as any;
    delete global.hdwallet;
    // As in a browser: no CommonJS module and no AMD define, so the build sets the global
    new Function('exports', 'module', 'define', code)(undefined, undefined, undefined);
    expect(global.hdwallet).toBeDefined();

    const { HDWallet, cryptocurrencies, mnemonics } = global.hdwallet;
    const wallet = new HDWallet(cryptocurrencies.Bitcoin).fromMnemonic(new mnemonics.BIP39Mnemonic(MNEMONIC));
    expect(wallet.getAddress()).toBe(ADDRESS);
    delete global.hdwallet;
  });
});

describe('dist ESM build', () => {

  it.each(['hdwallet.js', 'hdwallet.min.js'])('%s is imported as a module and works', (file: string) => {
    // Jest runs CommonJS, so a separate Node.js process imports the module; `hdwallet` is the import the README shows
    const script = `
      import { hdwallet, HDWallet, cryptocurrencies, mnemonics } from ${JSON.stringify(pathToFileURL(join(DIST, file)).href)};
      const wallet = new HDWallet(cryptocurrencies.Bitcoin).fromMnemonic(new mnemonics.BIP39Mnemonic(${JSON.stringify(MNEMONIC)}));
      console.log(JSON.stringify({ address: wallet.getAddress(), hdwallet: typeof hdwallet }));
    `;
    const result = spawnSync(process.execPath, ['--input-type=module', '--no-warnings', '-e', script], { encoding: 'utf8' });
    expect(result.stderr).toBe('');
    expect(JSON.parse(result.stdout)).toEqual({ address: ADDRESS, hdwallet: 'object' });
  }, 60000);
});
