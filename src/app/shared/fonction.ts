import { KeyValue } from '@angular/common';

export function sortDesc(aKv: KeyValue<string, any>, bKv: KeyValue<string, any>) {
  const rx: RegExp = /(\d+)|(\D+)/g;
  const rd: RegExp = /\d+/;

  const as: string = aKv.value;
  const bs: string = bKv.value;

  const a: string[] = String(as).match(rx) ?? [];
  const b: string[] = String(bs).match(rx) ?? [];

  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    const a1 = a[i];
    const b1 = b[i];
    if (rd.test(a1) || rd.test(b1)) {
      if (!rd.test(a1)) {
        return -1;
      }
      if (!rd.test(b1)) {
        return 1;
      }
      if (a1 !== b1) {
        return Number(b1) - Number(a1);
      }
    } else {
      if (a1 !== b1) {
        return b1.localeCompare(a1);
      }
    }
  }
  return b.length - a.length;
}

export function sortAsc(aKv: KeyValue<string, any>, bKv: KeyValue<string, any>) {
  const rx: RegExp = /(\d+)|(\D+)/g;
  const rd: RegExp = /\d+/;

  const as: string = aKv.value;
  const bs: string = bKv.value;

  const a: string[] = String(as).match(rx) ?? [];
  const b: string[] = String(bs).match(rx) ?? [];

  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    const a1 = a[i];
    const b1 = b[i];
    if (rd.test(a1) || rd.test(b1)) {
      if (!rd.test(a1)) {
        return 1;
      }
      if (!rd.test(b1)) {
        return -1;
      }
      if (a1 !== b1) {
        return Number(a1) - Number(b1);
      }
    } else {
      if (a1 !== b1) {
        return a1.localeCompare(b1);
      }
    }
  }
  return a.length - b.length;
}
