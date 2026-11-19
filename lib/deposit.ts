export const TERMS = [
  { months: 3, rate: 4 },
  { months: 6, rate: 4.5 },
  { months: 12, rate: 5 },
  { months: 16, rate: 5.5 },
  { months: 24, rate: 6 },
];
export const MIN_DEPOSIT = 1000;

const pad = (n: number) => String(n).padStart(2, '0');
export const fmtDate = (d: Date) => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
export const addMonths = (d: Date, m: number) => {
  const r = new Date(d);
  r.setMonth(r.getMonth() + m);
  return r;
};
