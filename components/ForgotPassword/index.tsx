import React, { useEffect, useState } from 'react'
import {
	View,
	Text,
	Pressable,
	StyleSheet,
	Alert,
	Platform,
} from 'react-native'
import Screen from '../common/Screen'
import Input, { Label } from '../common/Input'
import Button from '../common/Button'
import Card from '../common/Card'
import { useOtp } from '../common/OtpRow'
import { useNav } from '../../navigation/useNav'
import { colors } from '../../theme'

const notify = (title: string, msg: string) =>
	Platform.OS === 'web'
		? window.alert(`${title}\n${msg}`)
		: Alert.alert(title, msg)

export default function ForgotPassword() {
	const navigation = useNav()
	const [step, setStep] = useState<'phone' | 'code'>('phone')
	const [phone, setPhone] = useState('')
	const [code, setCode] = useState('')
	const [wait, setWait] = useState(0)
	const otp = useOtp()

	useEffect(() => {
		if (wait <= 0) return
		const t = setTimeout(() => setWait(wait - 1), 1000)
		return () => clearTimeout(t)
	}, [wait])

	const send = () => {
		otp.send()
		setWait(30)
		setStep('code')
	}

	const submit = () => {
		if (!otp.check(code)) {
			notify('Wrong code', 'The code you entered is incorrect.')
			return
		}
		navigation.replace('ChangePassword', { mode: 'reset' })
	}

	return (
		<Screen title='Forgot password'>
			<Card style={{ padding: 20 }}>
				{step === 'phone' ? (
					<>
						<Label>Type your phone number</Label>
						<Input
							placeholder='(+84)'
							keyboardType='phone-pad'
							value={phone}
							onChangeText={setPhone}
						/>
						<Text style={styles.hint}>
							We texted you a code to verify your phone number
						</Text>
						<Button
							title='Send'
							disabled={phone.replace(/\D/g, '').length < 6}
							onPress={send}
						/>
					</>
				) : (
					<>
						<Label>Type a code</Label>
						<View style={{ flexDirection: 'row', gap: 10 }}>
							<View style={{ flex: 1 }}>
								<Input
									placeholder='Code'
									keyboardType='number-pad'
									maxLength={4}
									value={code}
									onChangeText={setCode}
								/>
							</View>
							<Button
								title={wait > 0 ? `${wait}s` : 'Resend'}
								small
								disabled={wait > 0}
								onPress={() => {
									otp.send()
									setWait(30)
								}}
								style={{ width: 84 }}
							/>
						</View>
						<Text style={styles.hintSmall}>
							We texted you a code to verify your phone number{' '}
							<Text style={styles.link}>{phone}</Text>
						</Text>
						<Text style={styles.hintSmall}>
							This code will expired 10 minutes after this message. If you don't
							get a message.
						</Text>
						<Button
							title='Change password'
							disabled={code.length < 4}
							onPress={submit}
							style={{ marginTop: 14 }}
						/>
					</>
				)}
			</Card>
			{step === 'code' && (
				<Pressable
					onPress={() => {
						setStep('phone')
						setCode('')
					}}
					style={{ alignSelf: 'center', marginTop: 40 }}
				>
					<Text style={styles.link}>Change your phone number</Text>
				</Pressable>
			)}
		</Screen>
	)
}

const styles = StyleSheet.create({
	hint: { fontSize: 16, color: colors.text, marginBottom: 20, lineHeight: 22 },
	hintSmall: {
		fontSize: 12,
		color: colors.muted,
		lineHeight: 18,
		marginBottom: 8,
	},
	link: { color: colors.primary, fontWeight: '700', fontSize: 12 },
})
