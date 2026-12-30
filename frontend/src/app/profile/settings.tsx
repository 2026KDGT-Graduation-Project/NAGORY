import { Button, View } from 'react-native';
import { signOut } from '../../features/auth/authActions';

export default function SettingsScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <Button title="ログアウト" onPress={() => signOut()} />
    </View>
  );
}