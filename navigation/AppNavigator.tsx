import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { RootStackParamList, TabParamList } from './types';
import TabBar from '../components/common/TabBar';

import SignIn from '../components/SignIn';
import SignUp from '../components/SignUp';
import ForgotPassword from '../components/ForgotPassword';
import Home from '../components/Home';
import Search from '../components/Search';
import Message from '../components/Message';
import Setting from '../components/Setting';
import AccountCard from '../components/AccountCard';
import ExchangeRate from '../components/ExchangeRate';
import PayBill from '../components/PayBill';
import TransactionReport from '../components/TransactionReport';
import Transfer from '../components/Transfer';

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
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="SignIn" component={SignIn} />
      <Stack.Screen name="SignUp" component={SignUp} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="Main" component={MainTabs} />
      <Stack.Screen name="AccountCard" component={AccountCard} />
      <Stack.Screen name="ExchangeRate" component={ExchangeRate} />
      <Stack.Screen name="PayBill" component={PayBill} />
      <Stack.Screen name="TransactionReport" component={TransactionReport} />
      <Stack.Screen name="Transfer" component={Transfer} />
    </Stack.Navigator>
  );
}
