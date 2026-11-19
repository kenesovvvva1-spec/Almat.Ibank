import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { RootStackParamList, TabParamList } from './types';
import TabBar from '../components/common/TabBar';

import SignIn from '../components/SignIn';
import SignUp from '../components/SignUp';
import ForgotPassword from '../components/ForgotPassword';
import AccountCard from '../components/AccountCard';
import CardDetail from '../components/CardDetail';
import AddCard from '../components/AddCard';
import Transfer from '../components/Transfer';
import ConfirmTransaction from '../components/ConfirmTransaction';
import Result from '../components/Result';
import Withdraw from '../components/Withdraw';
import MobilePrepaid from '../components/MobilePrepaid';
import PayBill from '../components/PayBill';
import BillCode from '../components/BillCode';
import BillDetail from '../components/BillDetail';
import PaymentHistory from '../components/PaymentHistory';
import SaveOnline from '../components/SaveOnline';
import SaveAdd from '../components/SaveAdd';
import SaveManagement from '../components/SaveManagement';
import CreditCard from '../components/CreditCard';
import TransactionReport from '../components/TransactionReport';
import Beneficiary from '../components/Beneficiary';
import AddBeneficiary from '../components/AddBeneficiary';
import Branch from '../components/Branch';
import InterestRate from '../components/InterestRate';
import ExchangeRate from '../components/ExchangeRate';
import Exchange from '../components/Exchange';
import Chat from '../components/Chat';
import ChangePassword from '../components/ChangePassword';
import Language from '../components/Language';
import AppInformation from '../components/AppInformation';
import Home from '../components/Home';
import Search from '../components/Search';
import Message from '../components/Message';
import Setting from '../components/Setting';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <TabBar {...props} />}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Search" component={Search} />
      <Tab.Screen name="Message" component={Message} />
      <Tab.Screen name="Setting" component={Setting} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="SignIn"
      screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
    >
      <Stack.Screen name="SignIn" component={SignIn} />
      <Stack.Screen name="Main" component={MainTabs} options={{ gestureEnabled: false }} />
      <Stack.Screen name="SignUp" component={SignUp} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="AccountCard" component={AccountCard} />
      <Stack.Screen name="CardDetail" component={CardDetail} />
      <Stack.Screen name="AddCard" component={AddCard} />
      <Stack.Screen name="Transfer" component={Transfer} />
      <Stack.Screen name="ConfirmTransaction" component={ConfirmTransaction} />
      <Stack.Screen name="Result" component={Result} />
      <Stack.Screen name="Withdraw" component={Withdraw} />
      <Stack.Screen name="MobilePrepaid" component={MobilePrepaid} />
      <Stack.Screen name="PayBill" component={PayBill} />
      <Stack.Screen name="BillCode" component={BillCode} />
      <Stack.Screen name="BillDetail" component={BillDetail} />
      <Stack.Screen name="PaymentHistory" component={PaymentHistory} />
      <Stack.Screen name="SaveOnline" component={SaveOnline} />
      <Stack.Screen name="SaveAdd" component={SaveAdd} />
      <Stack.Screen name="SaveManagement" component={SaveManagement} />
      <Stack.Screen name="CreditCard" component={CreditCard} />
      <Stack.Screen name="TransactionReport" component={TransactionReport} />
      <Stack.Screen name="Beneficiary" component={Beneficiary} />
      <Stack.Screen name="AddBeneficiary" component={AddBeneficiary} />
      <Stack.Screen name="Branch" component={Branch} />
      <Stack.Screen name="InterestRate" component={InterestRate} />
      <Stack.Screen name="ExchangeRate" component={ExchangeRate} />
      <Stack.Screen name="Exchange" component={Exchange} />
      <Stack.Screen name="Chat" component={Chat} />
      <Stack.Screen name="ChangePassword" component={ChangePassword} />
      <Stack.Screen name="Language" component={Language} />
      <Stack.Screen name="AppInformation" component={AppInformation} />
    </Stack.Navigator>
  );
}
