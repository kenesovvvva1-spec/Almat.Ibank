import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../theme';
import { PhotoKey } from '../lib/assets';

export type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

export type Account = { id: string; name: string; number: string; balance: number; branch: string };
export type BankCardT = {
  id: string; holder: string; type: string; number: string; balance: number;
  variant: 'blue' | 'orange'; validFrom: string; goodThru: string;
};
export type BenGroup = 'card' | 'same' | 'other';
export type Beneficiary = {
  id: string; name: string; number: string; group: BenGroup; bank?: string; branch?: string; photo?: PhotoKey;
};
export type Tx = { id: string; title: string; sub?: string; amount: number; day: string; icon: IconName; color: string };
export type Deposit = { id: string; account: string; from: string; to: string; months: number; rate: number; amount: number };
export type ChatMsg = { id: string; from: 'bank' | 'me'; text: string; date: string };
export type Message = { id: string; title: string; date: string; icon: IconName; color: string; unread: boolean; thread: ChatMsg[] };
export type BillKind = 'electric' | 'water' | 'mobile' | 'internet';
export type BillPayment = { id: string; kind: BillKind; month: string; date: string; ok: boolean; amount: number; company: string };
export type Purchase = { id: string; title: string; date: string; amount: number; icon: IconName; color: string };
export type User = { name: string; login: string; password: string; phone: string };

type SpendInput = { accountId: string; amount: number; title: string; sub?: string; icon: IconName; color: string };

type Store = {
  user: User;
  setUser: (u: Partial<User>) => void;
  loggedIn: boolean;
  setLoggedIn: (v: boolean) => void;
  touchId: boolean;
  setTouchId: (v: boolean) => void;
  language: string;
  setLanguage: (l: string) => void;

  accounts: Account[];
  cards: BankCardT[];
  addCard: (c: Omit<BankCardT, 'id'>) => void;
  removeCard: (id: string) => void;
  beneficiaries: Beneficiary[];
  addBeneficiary: (b: Omit<Beneficiary, 'id'>) => void;
  removeBeneficiary: (id: string) => void;
  transactions: Tx[];
  deposits: Deposit[];
  addDeposit: (d: Omit<Deposit, 'id'>) => void;
  messages: Message[];
  markRead: (id: string) => void;
  sendChat: (id: string, text: string) => void;
  billPayments: BillPayment[];
  addBillPayment: (p: Omit<BillPayment, 'id'>) => void;
  purchases: Purchase[];
  clearPurchases: () => void;

  getAccount: (id: string) => Account;
  /** списывает деньги и добавляет операцию. Возвращает false, если не хватает средств */
  spend: (s: SpendInput) => boolean;
};

const Ctx = createContext<Store | null>(null);
let counter = 100;
const uid = () => String(++counter);

const initialAccounts: Account[] = [
  { id: 'a1', name: 'Account 1', number: '1900 8988 1234', balance: 20000, branch: 'New York' },
  { id: 'a2', name: 'Account 2', number: '8988 1234', balance: 12000, branch: 'New York' },
  { id: 'a3', name: 'Account 3', number: '1900 1234 2222', balance: 230000, branch: 'New York' },
];

const initialCards: BankCardT[] = [
  { id: 'c1', holder: 'John Smith', type: 'Amazon Platinium', number: '4756 •••• •••• 9018', balance: 3469.52, variant: 'blue', validFrom: '10/15', goodThru: '10/20' },
  { id: 'c2', holder: 'John Smith', type: 'Amazon Platinium', number: '4756 •••• •••• 9018', balance: 3469.52, variant: 'orange', validFrom: '10/15', goodThru: '10/20' },
];

const initialBens: Beneficiary[] = [
  { id: 'b1', name: 'Push', number: '12788980890', group: 'card', photo: 'push' },
  { id: 'b2', name: 'Olivia', number: '0345976231', group: 'card', photo: 'olivia' },
  { id: 'b3', name: 'Alexander', number: '12788980890', group: 'same', photo: 'alexander' },
  { id: 'b4', name: 'Harper', number: '0345976231', group: 'same', photo: 'harper' },
  { id: 'b5', name: 'Thomas', number: '12788980890', group: 'other', bank: 'US bank', branch: 'New York', photo: 'thomas' },
  { id: 'b6', name: 'Sanmatha', number: '0345976231', group: 'other', bank: 'Citibank', branch: 'New York', photo: 'sanmatha' },
  { id: 'b7', name: 'Justin Biber', number: '12788980890', group: 'other', bank: 'Citibank', branch: 'New York', photo: 'biber' },
  { id: 'b8', name: 'Emma', number: '0123456789109', group: 'card', photo: 'emma' },
  { id: 'b9', name: 'Justin', number: '0987654321', group: 'card', photo: 'justin' },
];

const initialTx: Tx[] = [
  { id: 't1', title: 'Water Bill', sub: 'Unsuccessfully', amount: -280, day: 'Today', icon: 'water', color: colors.primary },
  { id: 't2', title: 'Income: Salary Oct', amount: 1200, day: 'Yesterday', icon: 'cash', color: colors.pink },
  { id: 't3', title: 'Electric Bill', sub: 'Successfully', amount: -480, day: 'Yesterday', icon: 'flash', color: colors.blue },
  { id: 't4', title: 'Income : Jane transfers', amount: 500, day: 'Yesterday', icon: 'swap-horizontal', color: colors.orange },
  { id: 't5', title: 'Internet Bill', sub: 'Successfully', amount: -100, day: 'Yesterday', icon: 'wifi', color: colors.teal },
];

const initialDeposits: Deposit[] = [
  { id: 'd1', account: '1900 8988 5456', from: '02/11/2019', to: '02/11/2020', months: 12, rate: 5, amount: 3000 },
  { id: 'd2', account: '1900 8112 5222', from: '02/11/2019', to: '02/11/2020', months: 12, rate: 5, amount: 2000 },
  { id: 'd3', account: '4411 0000 1234', from: '02/11/2019', to: '02/11/2020', months: 12, rate: 5, amount: 1000 },
];

const initialMessages: Message[] = [
  {
    id: 'm1', title: 'Bank of America', date: 'Today', icon: 'bank', color: colors.primary, unread: true,
    thread: [
      { id: 'x1', from: 'bank', date: '8/10/2018', text: 'Did you attempt transaction on debit card ending in 0000 at Mechan1 in NJ for $1,200? Reply YES or NO' },
      { id: 'x2', from: 'me', date: '8/10/2018', text: 'Yes' },
      { id: 'x3', from: 'bank', date: '8/10/2018', text: 'Bank of America : 256486 is your authorization code which expires in 10 minutes. If you didn’t request the code. Call : 18009898 for assistance' },
    ],
  },
  { id: 'm2', title: 'Account', date: '12/10', icon: 'account', color: colors.pink, unread: true, thread: [{ id: 'y1', from: 'bank', date: '12/10/2018', text: 'Your account is limited. Please follow the instructions in the app to restore full access.' }] },
  { id: 'm3', title: 'Alert', date: '11/10', icon: 'file-document', color: colors.blue, unread: true, thread: [{ id: 'z1', from: 'bank', date: '11/10/2018', text: 'Your statement is ready for you to download in Transaction report.' }] },
  { id: 'm4', title: 'Paypal', date: '10/11', icon: 'alpha-p-circle', color: colors.orange, unread: false, thread: [{ id: 'p1', from: 'bank', date: '10/11/2018', text: 'Your account has been locked. Please contact support to unlock it.' }] },
  { id: 'm5', title: 'Withdraw', date: '10/12', icon: 'atm', color: colors.teal, unread: false, thread: [{ id: 'w1', from: 'bank', date: '10/12/2018', text: 'Dear customer, 2987456 is your confirmation code for the withdrawal.' }] },
];

const mk = (kind: BillKind, company: string, amount: number, rows: [string, string, boolean][]): BillPayment[] =>
  rows.map(([month, date, ok]) => ({ id: uid(), kind, month, date, ok, amount, company }));

const initialBills: BillPayment[] = [
  ...mk('electric', 'EVN', 480, [['October', '30/10/2019', false], ['September', '30/09/2019', true], ['August', '30/08/2019', true], ['July', '30/07/2019', true], ['June', '30/06/2019', true], ['May', '30/05/2019', true]]),
  ...mk('water', 'Saigon Water', 120, [['October', '30/10/2019', true], ['September', '30/09/2019', true], ['August', '30/08/2019', true]]),
  ...mk('mobile', 'Viettel', 30, [['October', '30/10/2019', true], ['September', '30/09/2019', true], ['August', '30/08/2019', true]]),
  ...mk('internet', 'Capi Telecom', 50, [['October', '30/10/2019', false], ['September', '30/10/2019', true], ['August', '30/10/2019', true], ['July', '30/10/2019', true], ['June', '30/10/2019', true]]),
];

const initialPurchases: Purchase[] = [
  { id: 'u1', title: 'Buy Camera', date: '02/11/2018', amount: 1200, icon: 'camera', color: colors.primary },
  { id: 'u2', title: 'Buy Television', date: '02/11/2018', amount: 1200, icon: 'television', color: colors.pink },
  { id: 'u3', title: 'Buy Camera', date: '02/11/2018', amount: 1200, icon: 'camera', color: colors.blue },
  { id: 'u4', title: 'Buy Television', date: '02/11/2018', amount: 1200, icon: 'television', color: colors.orange },
];

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [user, setUserState] = useState<User>({ name: 'Push Puttichai', login: 'push', password: '123456', phone: '(+84) 0398829xxx' });
  const [loggedIn, setLoggedIn] = useState(false);
  const [touchId, setTouchId] = useState(true);
  const [language, setLanguage] = useState('English');
  const [accounts, setAccounts] = useState(initialAccounts);
  const [cards, setCards] = useState(initialCards);
  const [beneficiaries, setBens] = useState(initialBens);
  const [transactions, setTx] = useState(initialTx);
  const [deposits, setDeposits] = useState(initialDeposits);
  const [messages, setMessages] = useState(initialMessages);
  const [billPayments, setBills] = useState(initialBills);
  const [purchases, setPurchases] = useState(initialPurchases);

  const setUser = useCallback((u: Partial<User>) => setUserState((p) => ({ ...p, ...u })), []);

  const getAccount = useCallback(
    (id: string) => accounts.find((a) => a.id === id) ?? accounts[0],
    [accounts],
  );

  const spend = useCallback(
    (s: SpendInput) => {
      const acc = accounts.find((a) => a.id === s.accountId);
      if (!acc || acc.balance < s.amount) return false;
      setAccounts((list) => list.map((a) => (a.id === acc.id ? { ...a, balance: a.balance - s.amount } : a)));
      setTx((list) => [
        { id: uid(), title: s.title, sub: s.sub ?? 'Successfully', amount: -s.amount, day: 'Today', icon: s.icon, color: s.color },
        ...list,
      ]);
      return true;
    },
    [accounts],
  );

  const value = useMemo<Store>(
    () => ({
      user, setUser, loggedIn, setLoggedIn, touchId, setTouchId, language, setLanguage,
      accounts, cards,
      addCard: (c) => setCards((l) => [...l, { ...c, id: uid() }]),
      removeCard: (id) => setCards((l) => l.filter((c) => c.id !== id)),
      beneficiaries,
      addBeneficiary: (b) => setBens((l) => [{ ...b, id: uid() }, ...l]),
      removeBeneficiary: (id) => setBens((l) => l.filter((b) => b.id !== id)),
      transactions,
      deposits,
      addDeposit: (d) => setDeposits((l) => [{ ...d, id: uid() }, ...l]),
      messages,
      markRead: (id) => setMessages((l) => l.map((m) => (m.id === id ? { ...m, unread: false } : m))),
      sendChat: (id, text) =>
        setMessages((l) =>
          l.map((m) =>
            m.id === id
              ? { ...m, thread: [...m.thread, { id: uid(), from: 'me', text, date: 'Today' }] }
              : m,
          ),
        ),
      billPayments,
      addBillPayment: (p) => setBills((l) => [{ ...p, id: uid() }, ...l]),
      purchases,
      clearPurchases: () => setPurchases([]),
      getAccount, spend,
    }),
    [user, setUser, loggedIn, touchId, language, accounts, cards, beneficiaries, transactions, deposits, messages, billPayments, purchases, getAccount, spend],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const v = useContext(Ctx);
  if (!v) throw new Error('useStore must be used inside StoreProvider');
  return v;
}
