import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import ScreenHeader from '../common/ScreenHeader';
import Card from '../common/Card';
import { colors } from '../../theme';

const messages = [
  { id: '1', title: 'Bank of America', text: 'Bank of America : 256486 is the au...', date: 'Today', icon: 'bank', color: colors.primary },
  { id: '2', title: 'Account', text: 'Your account is limited. Please foll...', date: '12/10', icon: 'account', color: colors.pink },
  { id: '3', title: 'Alert', text: 'Your statement is ready for you to...', date: '11/10', icon: 'file-document', color: colors.blue },
  { id: '4', title: 'Paypal', text: 'Your account has been locked. Ple...', date: '10/11', icon: 'alpha-p-circle', color: colors.orange },
  { id: '5', title: 'Withdraw', text: 'Dear customer, 2987456 is your co...', date: '10/12', icon: 'atm', color: colors.teal },
] as const;

export default function Message() {
  return (
    <View style={styles.root}>
      <ScreenHeader title="Message" showBack={false} />
      <FlatList
        data={messages}
        keyExtractor={(m) => m.id}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <View style={[styles.icon, { backgroundColor: item.color }]}>
              <MaterialCommunityIcons name={item.icon} size={22} color={colors.white} />
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.row}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.date}>{item.date}</Text>
              </View>
              <Text style={styles.text} numberOfLines={1}>{item.text}</Text>
            </View>
          </Card>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12 },
  icon: { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  title: { fontSize: 15, fontWeight: '500', color: colors.text },
  date: { fontSize: 11, color: colors.muted },
  text: { fontSize: 11, color: colors.muted, marginTop: 4 },
});
