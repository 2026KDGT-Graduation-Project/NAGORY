import { router } from 'expo-router';

import { RegisterScreen } from '../../features/auth/RegisterScreen';

// SCR-02 ユーザー登録。本物の登録処理は別 Issue。今は入力が正しければ初期設定（SCR-04）へ進むだけ（仮）
export default function Screen() {
  return (
    <RegisterScreen
      onSubmit={() => router.push('/onboarding')}
      onBack={() => router.back()}
      onGoLogin={() => router.dismissTo('/login')}
    />
  );
}
