import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import AuthLayout from '../common/AuthLayout';
import Input from '../common/Input';
import Button from '../common/Button';
import Checkbox from '../common/Checkbox';
import { useNav } from '../../navigation/useNav';
import { useStore } from '../../state/Store';
import { colors } from '../../theme';

export default function SignUp() {
  const navigation = useNav();
  const { setUser, setLoggedIn } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState('');
  const valid = name.trim() && phone.trim() && password && agree;

  const submit = () => {
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setUser({ name: name.trim(), login: phone.trim(), phone: phone.trim(), password });
    setLoggedIn(true);
    navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
  };

  return (
    <AuthLayout
      headerTitle="Sign up"
      title="Welcome to us,"
      subtitle="Hello there, create New account"
      icon="phone-portrait"
    >
      <Input placeholder="Name" value={name} onChangeText={setName} />
      <Input placeholder="Phone number / login" value={phone} onChangeText={setPhone} autoCapitalize="none" />
      <Input placeholder="Password" secure value={password} onChangeText={(t) => { setPassword(t); setError(''); }} error={!!error} />
      {!!error && <Text style={styles.error}>{error}</Text>}

      <Checkbox checked={agree} onChange={setAgree}>
        <Text style={styles.small}>
          By creating an account your aggree to our{' '}
          <Text style={styles.link}>Term and Condtions</Text>
        </Text>
      </Checkbox>

      <Button title="Sign up" disabled={!valid} style={{ marginTop: 28 }} onPress={submit} />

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
  error: { color: colors.pink, fontSize: 12, marginTop: -8, marginBottom: 12 },
  bottom: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  small: { fontSize: 13, color: colors.text },
  link: { color: colors.primary, fontWeight: '700' },
});
