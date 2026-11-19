import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AuthLayout from '../common/AuthLayout';
import Input from '../common/Input';
import Button from '../common/Button';
import { useNav } from '../../navigation/useNav';
import { useStore } from '../../state/Store';
import { authenticate } from '../../lib/biometric';
import { colors } from '../../theme';

export default function SignIn() {
  const navigation = useNav();
  const { user, touchId, setLoggedIn } = useStore();
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const valid = login.length > 0 && password.length > 0;

  const enter = () => {
    setLoggedIn(true);
    navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
  };

  const submit = () => {
    if (login.trim() === user.login && password === user.password) {
      setError('');
      enter();
    } else {
      setError('Wrong login or password');
    }
  };

  const fingerprint = async () => {
    if (!touchId) {
      setError('Touch ID is turned off in Settings');
      return;
    }
    if (await authenticate('Sign in to CoBank')) enter();
  };

  return (
    <AuthLayout
      headerTitle="Sign in"
      showBack={false}
      title="Welcome Back"
      subtitle="Hello there, sign in to continue"
      icon="lock-closed"
    >
      <Input placeholder="Login" value={login} onChangeText={(t) => { setLogin(t); setError(''); }} autoCapitalize="none" error={!!error} />
      <Input placeholder="Password" secure value={password} onChangeText={(t) => { setPassword(t); setError(''); }} error={!!error} onSubmitEditing={valid ? submit : undefined} />

      {!!error && <Text style={styles.error}>{error}</Text>}

      <Pressable onPress={() => navigation.navigate('ForgotPassword')} style={styles.forgot}>
        <Text style={styles.forgotText}>Forgot your password ?</Text>
      </Pressable>

      <Button title="Sign in" disabled={!valid} onPress={submit} />
      <Text style={styles.demo}>Demo: login “{user.login}”, password “{user.password}”</Text>

      <Pressable style={styles.finger} onPress={fingerprint}>
        <Ionicons name="finger-print" size={64} color={colors.primary} />
      </Pressable>

      <View style={styles.bottom}>
        <Text style={styles.small}>Don't have an account? </Text>
        <Pressable onPress={() => navigation.navigate('SignUp')}>
          <Text style={[styles.small, styles.link]}>Sign Up</Text>
        </Pressable>
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  error: { color: colors.pink, fontSize: 12, marginTop: -8, marginBottom: 8 },
  forgot: { alignSelf: 'flex-end', marginBottom: 32, marginTop: -4 },
  forgotText: { fontSize: 12, color: colors.muted },
  demo: { textAlign: 'center', fontSize: 11, color: colors.muted, marginTop: 10 },
  finger: { alignItems: 'center', marginVertical: 20 },
  bottom: { flexDirection: 'row', justifyContent: 'center' },
  small: { fontSize: 13, color: colors.text },
  link: { color: colors.primary, fontWeight: '700' },
});
