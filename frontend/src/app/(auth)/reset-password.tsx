import { router } from 'expo-router';

import { PasswordResetScreen } from '../../features/auth/PasswordResetScreen';
import { sendPasswordReset } from '../../features/auth/authActions';
// SCR-03 パスワード再設定。本物の再設定処理は別 Issue。今は入力が正しければログインへ戻るだけ（仮）
export default function Screen() {
  return (
    <PasswordResetScreen
      onSend={sendPasswordReset}
      onBack={() => router.back()}
      onGoLogin={() => router.dismissTo('/login')}
    />
  );
}
