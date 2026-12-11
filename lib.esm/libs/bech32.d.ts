export declare const CHARSET = "qpzry9x8gf2tvdw0s3jn54khce6mua7l";
export declare function convertBits(data: number[] | Uint8Array, fromBits: number, toBits: number, pad?: boolean): number[] | null;
export declare function bech32Encode(hrp: string, witprog: Uint8Array): string;
export declare function bech32Decode(expectedHrp: string, addr: string): [string, Uint8Array];
//# sourceMappingURL=bech32.d.ts.map