import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '../../theme';

export default function Avatar({ name, size = 48 }: { name: string; size?: number }) {
  return (
    <View
      style={{
        width: size, height: size, borderRadius: size / 2,
        backgroundColor: colors.primaryDark, alignItems: 'center', justifyContent: 'center',
      }}
    >
      <Text style={{ color: colors.white, fontWeight: '700', fontSize: size / 2.6 }}>
        {name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()}
      </Text>
    </View>
  );
}
