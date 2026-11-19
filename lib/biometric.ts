import * as LocalAuthentication from 'expo-local-authentication';

/**
 * Запрашивает Touch ID / Face ID.
 * Если на устройстве/эмуляторе нет биометрии — считаем проверку пройденной (демо-режим),
 * чтобы приложение можно было пройти целиком. Для продакшена верни здесь false.
 */
export async function authenticate(prompt = 'Touch ID for CoBank'): Promise<boolean> {
  try {
    const has = await LocalAuthentication.hasHardwareAsync();
    const enrolled = await LocalAuthentication.isEnrolledAsync();
    if (!has || !enrolled) return true;
    const res = await LocalAuthentication.authenticateAsync({ promptMessage: prompt });
    return res.success;
  } catch {
    return true;
  }
}
