# Almat iBank (Expo + React Native + TypeScript)

## Запуск
```
npm install
npx expo install --fix   # подтянет точные версии под вашу версию Expo
npx expo start
```
Откройте в Expo Go (QR-код) или эмуляторе.

## Демо-вход
Логин `push`, пароль `123456` (или аккаунт, который вы создадите в Sign up).
OTP-коды показываются во всплывающем окне (SMS-шлюза нет). Touch ID — через `expo-local-authentication`;
на устройстве/эмуляторе без биометрии проверка пропускается (см. `lib/biometric.ts`).

## Структура
- `state/Store.tsx` — общее состояние: счета, карты, бенефициары, операции, сообщения, вклады…
- `navigation/` — стек + нижние табы, типы маршрутов
- `components/<Screen>/index.tsx` — экраны (35 шт.)
- `components/common/` — Screen, Input, Select, PickerModal, OtpRow, Chips, BankCard, …
- `assets/` — иллюстрации и аватары, вырезанные из макета Figma
