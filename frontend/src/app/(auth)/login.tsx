import { router } from 'expo-router';

import { LoginScreen } from '../../features/auth/LoginScreen';

// SCR-01 ログイン。本物のログイン処理は別 Issue。今は入力が正しければメイン地図へ進むだけ（仮）
export default function Screen() {
  return (
    <LoginScreen
      onSubmit={() => router.replace('/')}
      onForgotPassword={() => router.push('/reset-password')}
      onRegister={() => router.push('/register')}
    />
  );
}
