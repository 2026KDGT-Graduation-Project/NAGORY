import { router } from 'expo-router';
import { Alert } from 'react-native';

import { signIn } from '../../features/auth/authActions';
import { LoginScreen } from '../../features/auth/LoginScreen';

// SCR-01 ログイン。本物のログイン処理は別 Issue。今は入力が正しければメイン地図へ進むだけ（仮）
export default function Screen() {
  return (
    <LoginScreen
      onSubmit={async (email, password) => {
  try {
    await signIn(email, password);
  } catch {
    Alert.alert('ログインできませんでした', 'メールアドレス、パスワード、通信状況を確認してください');
  }
}}
      onForgotPassword={() => router.push('/reset-password')}
      onRegister={() => router.push('/register')}
    />
  );
}
