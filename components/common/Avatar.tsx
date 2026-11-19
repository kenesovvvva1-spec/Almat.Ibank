import React from 'react';
import { View, Text, Image } from 'react-native';
import { colors } from '../../theme';
import { photos, PhotoKey } from '../../lib/assets';

type Props = { name: string; size?: number; photo?: PhotoKey };

export default function Avatar({ name, size = 48, photo }: Props) {
  if (photo) {
    return <Image source={photos[photo]} style={{ width: size, height: size, borderRadius: size / 2 }} />;
  }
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
