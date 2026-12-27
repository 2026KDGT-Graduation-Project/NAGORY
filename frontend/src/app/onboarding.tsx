import { Button, View } from 'react-native';
import { useAuth } from '../features/auth/AuthProvider';

export default function OnboardingScreen() {
  const { setNeedsOnboarding } = useAuth();
  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <Button title="メイン地図へ" onPress={() => setNeedsOnboarding(false)} />
    </View>
  );
}