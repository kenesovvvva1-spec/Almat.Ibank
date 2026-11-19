import { BillKind } from '../state/Store';

export const BILL_META: Record<BillKind, { title: string; fee: number; tax: number; feeLabel: string }> = {
  electric: { title: 'Electric bill', fee: 470, tax: 10, feeLabel: 'Electric fee' },
  water: { title: 'Water bill', fee: 120, tax: 5, feeLabel: 'Water fee' },
  mobile: { title: 'Mobile bill', fee: 30, tax: 2, feeLabel: 'Mobile fee' },
  internet: { title: 'Internet bill', fee: 50, tax: 10, feeLabel: 'Internet fee' },
};

export const COMPANIES = ['Capi Telecom', 'FPT Telecom', 'Viettel', 'VNPT'];
