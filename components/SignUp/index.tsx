import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import AuthLayout from '../common/AuthLayout';
import Input from '../common/Input';
import Button from '../common/Button';
import Checkbox from '../common/Checkbox';
import { colors } from '../../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'SignUp'>;

export default function SignUp({ navigation }: Props) {
  const [name, setName] = useState('');
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const valid = name && login && password && agree;

  return (
    <AuthLayout
      headerTitle="Sign up"
      title="Welcome to us,"
      subtitle="Hello there, create New account"
      icon="phone-portrait"
    >
      <Input placeholder="Name" value={name} onChangeText={setName} />
      <Input placeholder="Text input" value={login} onChangeText={setLogin} autoCapitalize="none" />
      <Input placeholder="Password" secure value={password} onChangeText={setPassword} />

      <Checkbox checked={agree} onChange={setAgree}>
        <Text style={styles.small}>
          By creating an account your aggree to our{' '}
          <Text style={styles.link}>Term and Condtions</Text>
        </Text>
      </Checkbox>

      <Button
        title="Sign up"
        disabled={!valid}
        style={{ marginTop: 28 }}
        onPress={() => navigation.replace('Main')}
      />

      <View style={styles.bottom}>
        <Text style={styles.small}>Have an account? </Text>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={[styles.small, styles.link]}>Sign In</Text>
        </Pressable>
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  bottom: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  small: { fontSize: 13, color: colors.text },
  link: { color: colors.primary, fontWeight: '700' },
});
