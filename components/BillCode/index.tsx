import React, { useState } from 'react';
import { Text, StyleSheet } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import Screen from '../common/Screen';
import Card from '../common/Card';
import Input, { Label } from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import { RootStackParamList } from '../../navigation/types';
import { useNav } from '../../navigation/useNav';
import { BILL_META, COMPANIES } from '../../lib/bills';
import { colors } from '../../theme';

export default function BillCode() {
  const navigation = useNav();
  const { params } = useRoute<RouteProp<RootStackParamList, 'BillCode'>>();
  const [company, setCompany] = useState<string>();
  const [code, setCode] = useState('');
  const needCompany = params.kind === 'internet';
  const valid = code.length >= 4 && (!needCompany || company);

  return (
    <Screen title="Pay the bill">
      <Card style={{ padding: 20 }}>
        {needCompany && (
          <Select placeholder="Choose company" value={company} onChange={setCompany} options={COMPANIES.map((c) => ({ value: c, label: c }))} />
        )}
        <Label>Type {params.kind} bill code</Label>
        <Input placeholder="Bill code" keyboardType="number-pad" value={code} onChangeText={setCode} />
        <Text style={styles.hint}>Please enter the correct bill code to check information.</Text>
        <Button title="Check" disabled={!valid} onPress={() => navigation.navigate('BillDetail', { kind: params.kind, code, company })} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hint: { fontSize: 12, color: colors.muted, lineHeight: 18, marginBottom: 20 },
});
