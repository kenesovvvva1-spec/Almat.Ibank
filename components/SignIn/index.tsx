import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import AuthLayout from '../common/AuthLayout';
import Input from '../common/Input';
import Button from '../common/Button';
import { colors } from '../../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'SignIn'>;

export default function SignIn({ navigation }: Props) {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const valid = login.length > 0 && password.length > 0;

  return (
    <AuthLayout
      headerTitle="Sign in"
      title="Welcome Back"
      subtitle="Hello there, sign in to continue"
      icon="lock-closed"
    >
      <Input placeholder="Text input" value={login} onChangeText={setLogin} autoCapitalize="none" />
      <Input placeholder="Password" secure value={password} onChangeText={setPassword} />

      <Pressable onPress={() => navigation.navigate('ForgotPassword')} style={styles.forgot}>
        <Text style={styles.forgotText}>Forgot your password ?</Text>
      </Pressable>

      <Button title="Sign in" disabled={!valid} onPress={() => navigation.replace('Main')} />

      <View style={styles.finger}>
        <Ionicons name="finger-print" size={64} color={colors.primary} />
      </View>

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
  forgot: { alignSelf: 'flex-end', marginBottom: 32, marginTop: -4 },
  forgotText: { fontSize: 12, color: colors.muted },
  finger: { alignItems: 'center', marginVertical: 20 },
  bottom: { flexDirection: 'row', justifyContent: 'center' },
  small: { fontSize: 13, color: colors.text },
  link: { color: colors.primary, fontWeight: '700' },
});
