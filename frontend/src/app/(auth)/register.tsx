import { router } from 'expo-router';
import { Alert } from 'react-native';

import { signUp } from '../../features/auth/authActions';
import { useAuth } from '../../features/auth/AuthProvider';
import { RegisterScreen } from '../../features/auth/RegisterScreen';

// SCR-02 ユーザー登録。本物の登録処理は別 Issue。今は入力が正しければ初期設定（SCR-04）へ進むだけ（仮）
export default function Screen() {
  const { setNeedsOnboarding } = useAuth();
  return (
    <RegisterScreen
      onSubmit={async ({ username, email, password }) => {
  setNeedsOnboarding(true);
  try {
    await signUp(username, email, password);
  } catch (e) {
    setNeedsOnboarding(false);
    Alert.alert('登録できませんでした', e instanceof Error ? e.message : '');
  }
}}
      onBack={() => router.back()}
      onGoLogin={() => router.dismissTo('/login')}
    />
  );
}
