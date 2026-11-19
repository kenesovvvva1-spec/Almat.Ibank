import { NavigatorScreenParams } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BillKind, BenGroup, IconName } from '../state/Store';
import { IllustrationName } from '../lib/assets';

export type TabParamList = {
  Home: undefined;
  Search: undefined;
  Message: undefined;
  Setting: undefined;
};

export type Segment = { t: string; c?: 'pink' | 'primary' };

export type ConfirmParams = {
  accountId: string;
  amount: number;
  fee?: number;
  rows: { label: string; value: string }[];
  /** запрашивать OTP + Touch ID (перевод) или только Touch ID */
  useOtp: boolean;
  record: { title: string; icon: IconName; color: string };
  success: { title: string; segments: Segment[]; illustration?: IllustrationName };
  saveBeneficiary?: { name: string; number: string; group: BenGroup; bank?: string; branch?: string };
};

export type RootStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
  ForgotPassword: undefined;
  Main: NavigatorScreenParams<TabParamList> | undefined;

  AccountCard: { tab?: 'Account' | 'Card' } | undefined;
  CardDetail: { id: string };
  AddCard: undefined;

  Transfer: { beneficiaryId?: string } | undefined;
  ConfirmTransaction: ConfirmParams;
  Result: {
    title: string;
    segments: Segment[];
    illustration?: IllustrationName;
    goTo?: 'Main' | 'SignIn';
    buttonLabel?: string;
  };

  Withdraw: undefined;
  MobilePrepaid: undefined;

  PayBill: undefined;
  BillCode: { kind: BillKind };
  BillDetail: { kind: BillKind; code: string; company?: string };
  PaymentHistory: undefined;

  SaveOnline: undefined;
  SaveAdd: undefined;
  SaveManagement: undefined;

  CreditCard: undefined;
  TransactionReport: undefined;
  Beneficiary: undefined;
  AddBeneficiary: undefined;

  Branch: undefined;
  InterestRate: undefined;
  ExchangeRate: undefined;
  Exchange: undefined;

  Chat: { id: string };
  ChangePassword: { mode?: 'reset' | 'change' } | undefined;
  Language: undefined;
  AppInformation: undefined;
};

export type Nav = NativeStackNavigationProp<RootStackParamList>;
