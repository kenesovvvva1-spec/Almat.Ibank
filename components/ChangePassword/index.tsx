import React, { useState } from 'react';
import { Text, StyleSheet } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import Screen from '../common/Screen';
import Input from '../common/Input';
import Button from '../common/Button';
import Card from '../common/Card';
import { useNav } from '../../navigation/useNav';
import { RootStackParamList } from '../../navigation/types';
import { useStore } from '../../state/Store';
import { colors } from '../../theme';

export default function ChangePassword() {
  const navigation = useNav();
  const route = useRoute<RouteProp<RootStackParamList, 'ChangePassword'>>();
  const reset = route.params?.mode === 'reset';
  const { user, setUser } = useStore();
  const [recent, setRecent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');

  const valid = next.length > 0 && confirm.length > 0 && (reset || recent.length > 0);

  const submit = () => {
    if (!reset && recent !== user.password) return setError('Recent password is incorrect');
    if (next.length < 6) return setError('New password must be at least 6 characters');
    if (next !== confirm) return setError('Passwords do not match');
    setUser({ password: next });
    navigation.replace('Result', {
      title: 'Change password successfully!',
      segments: [{ t: 'You have successfully change password.\nPlease use the new password when Sign in.' }],
      illustration: 'shield',
      goTo: reset ? 'SignIn' : 'Main',
      buttonLabel: 'Ok',
    });
  };

  return (
    <Screen title="Change password">
      <Card style={{ padding: 20 }}>
        {reset ? (
          <Input label="Type your new password" placeholder="New password" secure value={next} onChangeText={(t) => { setNext(t); setError(''); }} />
        ) : (
          <>
            <Input label="Recent password" placeholder="Recent password" secure value={recent} onChangeText={(t) => { setRecent(t); setError(''); }} />
            <Input label="New password" placeholder="New password" secure value={next} onChangeText={(t) => { setNext(t); setError(''); }} />
          </>
        )}
        <Input label="Confirm password" placeholder="Confirm new password" secure value={confirm} onChangeText={(t) => { setConfirm(t); setError(''); }} />
        {!!error && <Text style={styles.error}>{error}</Text>}
        <Button title="Change password" disabled={!valid} onPress={submit} style={{ marginTop: 8 }} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  error: { color: colors.pink, fontSize: 12, marginTop: -6, marginBottom: 8 },
});
