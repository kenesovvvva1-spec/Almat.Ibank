import React, { useState } from 'react'
import {
	View,
	TextInput,
	Pressable,
	Text,
	Alert,
	StyleSheet,
	Platform,
} from 'react-native'
import { Label } from './Input'
import { colors, radius } from '../../theme'

export function useOtp() {
	const [code, setCode] = useState<string | null>(null)
	return {
		sent: code !== null,
		send: () => {
			const c = String(Math.floor(1000 + Math.random() * 9000))
			setCode(c)
			// Демо: настоящего SMS-шлюза нет, поэтому показываем код в алерте
			if (Platform.OS === 'web') {
				console.log('OTP:', c)
				window.alert(`Demo code: ${c}`)
			} else {
				Alert.alert('OTP sent', `Demo code: ${c}`)
			}
		},
		check: (v: string) => code !== null && v.trim() === code,
	}
}

type Props = {
	value: string
	onChange: (v: string) => void
	otp: ReturnType<typeof useOtp>
	disabled?: boolean
}

export default function OtpRow({ value, onChange, otp, disabled }: Props) {
	return (
		<View style={{ marginBottom: 16 }}>
			<Label>Get OTP to verify transaction</Label>
			<View style={{ flexDirection: 'row', gap: 10 }}>
				<View style={styles.input}>
					<TextInput
						placeholder='OTP'
						placeholderTextColor={colors.muted}
						keyboardType='number-pad'
						maxLength={4}
						value={value}
						onChangeText={onChange}
						style={{ flex: 1, fontSize: 14, color: colors.text }}
					/>
				</View>
				<Pressable
					onPress={otp.send}
					disabled={disabled}
					style={[styles.btn, disabled && { backgroundColor: colors.disabled }]}
				>
					<Text style={styles.btnText}>{otp.sent ? 'Resend' : 'Get OTP'}</Text>
				</Pressable>
			</View>
		</View>
	)
}

const styles = StyleSheet.create({
	input: {
		flex: 1,
		height: 44,
		borderWidth: 1,
		borderColor: colors.border,
		borderRadius: radius.md,
		paddingHorizontal: 14,
		justifyContent: 'center',
		backgroundColor: colors.white,
	},
	btn: {
		height: 44,
		paddingHorizontal: 18,
		borderRadius: radius.md,
		backgroundColor: colors.primary,
		alignItems: 'center',
		justifyContent: 'center',
	},
	btnText: { color: colors.white, fontSize: 14, fontWeight: '500' },
})
