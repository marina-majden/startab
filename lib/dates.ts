import type { ISODate } from './types';

const p2 = (n: number) => String(n).padStart(2, '0');

export function toISO(d: Date): ISODate {
  return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
}

export function daysInMonth(year: number, month0: number): number {
  return new Date(year, month0 + 1, 0).getDate();
}

/** All dates of the month containing `ref`, as ISO strings (1st..last). */
export function monthDays(ref: Date): ISODate[] {
  const y = ref.getFullYear();
  const m = ref.getMonth();
  return Array.from({ length: daysInMonth(y, m) }, (_, i) => toISO(new Date(y, m, i + 1)));
}

export function dayNumber(iso: ISODate): number {
  return Number(iso.slice(8, 10));
}
