import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ScreenHeader from '../common/ScreenHeader';
import Input from '../common/Input';
import Button from '../common/Button';
import Card from '../common/Card';
import { colors } from '../../theme';

export default function ForgotPassword() {
  const [phone, setPhone] = useState('');

  return (
    <View style={styles.root}>
      <ScreenHeader title="Forgot password" />
      <View style={{ paddingHorizontal: 16 }}>
        <Card style={{ padding: 20 }}>
          <Text style={styles.label}>Type your phone number</Text>
          <Input
            placeholder="(+84)"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
          <Text style={styles.hint}>We texted you a code to verify your phone number</Text>
          <Button title="Send" disabled={phone.length < 5} />
        </Card>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },
  label: { fontSize: 13, fontWeight: '600', color: colors.muted, marginBottom: 10 },
  hint: { fontSize: 16, color: colors.text, marginBottom: 20, lineHeight: 22 },
});
