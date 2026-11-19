import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import Screen from '../common/Screen';
import { useStore } from '../../state/Store';
import { colors } from '../../theme';

export default function AppInformation() {
  const { language } = useStore();
  const rows = [['Date of manufacture', 'Dec 2019'], ['Version', '9.0.2'], ['Language', language]];
  return (
    <Screen title="App information" contentStyle={{ paddingHorizontal: 20 }}>
      <Text style={styles.name}>CaBank E-mobile Banking</Text>
      {rows.map(([k, v]) => (
        <View key={k} style={styles.row}>
          <Text style={styles.k}>{k}</Text>
          <Text style={styles.v}>{v}</Text>
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  name: { textAlign: 'center', fontSize: 18, fontWeight: '700', color: colors.text, marginVertical: 24 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#EEEDF5' },
  k: { fontSize: 15, color: colors.text },
  v: { fontSize: 14, fontWeight: '700', color: colors.primary },
});
