import React, { useState } from 'react';
import { Text, Pressable, View, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RouteProp, useRoute } from '@react-navigation/native';
import Screen from '../common/Screen';
import Button from '../common/Button';
import OtpRow, { useOtp } from '../common/OtpRow';
import { Label } from '../common/Input';
import { RootStackParamList } from '../../navigation/types';
import { useNav } from '../../navigation/useNav';
import { useStore } from '../../state/Store';
import { authenticate } from '../../lib/biometric';
import { mask } from '../../lib/format';
import { colors, radius } from '../../theme';

/** Подтверждение операции: данные + OTP и/или Touch ID. Используется в Transfer и Mobile prepaid */
export default function ConfirmTransaction() {
  const navigation = useNav();
  const { params: p } = useRoute<RouteProp<RootStackParamList, 'ConfirmTransaction'>>();
  const { spend, getAccount, addBeneficiary, touchId } = useStore();
  const otp = useOtp();
  const [code, setCode] = useState('');
  const [bio, setBio] = useState(false);

  const acc = getAccount(p.accountId);
  const verified = bio || (p.useOtp && otp.check(code));
  const canBio = touchId;

  const scan = async () => {
    if (await authenticate()) setBio(true);
    else Alert.alert('Touch ID', 'Authentication failed. Try again.');
  };

  const confirm = () => {
    const total = p.amount + (p.fee ?? 0);
    const ok = spend({ accountId: p.accountId, amount: total, title: p.record.title, icon: p.record.icon, color: p.record.color });
    if (!ok) {
      Alert.alert('Insufficient funds', 'Not enough balance on the selected account.');
      return;
    }
    if (p.saveBeneficiary) addBeneficiary(p.saveBeneficiary);
    navigation.reset({
      index: 0,
      routes: [
        { name: 'Main' },
        { name: 'Result', params: { title: p.success.title, segments: p.success.segments, illustration: p.success.illustration ?? 'wallet' } },
      ],
    });
  };

  return (
    <Screen title="Confirm">
      <Label>Confirm transaction information</Label>
      <Field label="From" value={mask(acc.number)} />
      {p.rows.map((r) => <Field key={r.label} label={r.label} value={r.value} />)}

      {p.useOtp && <OtpRow value={code} onChange={setCode} otp={otp} />}

      {canBio && (
        <>
          <Label>{p.useOtp ? 'Or use Touch ID to verify transaction' : 'Use Touch ID to verify transaction'}</Label>
          <Pressable onPress={scan} style={styles.finger}>
            <Ionicons name="finger-print" size={64} color={bio ? colors.teal : colors.primary} />
            {bio && <Text style={styles.ok}>Verified</Text>}
          </Pressable>
        </>
      )}

      <Button title="Confirm" disabled={!verified} onPress={confirm} />
    </Screen>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ marginBottom: 14 }}>
      <Label>{label}</Label>
      <View style={styles.box}><Text style={styles.value}>{value}</Text></View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { height: 44, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, paddingHorizontal: 14, justifyContent: 'center' },
  value: { fontSize: 14, color: colors.text },
  finger: { alignItems: 'center', marginVertical: 14 },
  ok: { color: colors.teal, fontSize: 12, marginTop: 4, fontWeight: '600' },
});
