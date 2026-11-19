/** 12345.5 -> "$12,345.5" */
export function money(n: number): string {
  const sign = n < 0 ? '-' : '';
  const [int, dec] = Math.abs(n).toFixed(2).split('.');
  const withCommas = int.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${sign}$${withCommas}${dec === '00' ? '' : '.' + dec}`;
}

export const mask = (num: string) => `**** **** ${num.replace(/\s/g, '').slice(-4)}`;
