import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Button, Text, View } from 'react-native';
import { apiFetch } from '../../lib/api';

export default function ProfileScreen() {
  const [result, setResult] = useState('読み込み中');

  useEffect(() => {
    apiFetch('/me')
      .then((me) => setResult(JSON.stringify(me, null, 2)))
      .catch((e) => setResult(e.message));
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 12 }}>
      <Text>{result}</Text>
      <Button title="プロフィール設定" onPress={() => router.push('/profile/settings')} />
    </View>
  );
}