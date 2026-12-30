import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Text } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';
import { ScreenContainer } from '../components/ScreenContainer';
import { TextField } from '../components/TextField';
import { updatePassword } from '../features/auth/authActions';
import { validatePassword } from '../features/auth/validation';
import { supabase } from '../lib/supabase';

export default function UpdatePasswordScreen() {
  const { code } = useLocalSearchParams<{ code?: string }>();
  const used = useRef(false);
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!code) return setMessage('リンクが無効か、期限切れです');
    if (used.current) return; // コードは1回しか使えない
    used.current = true;
    supabase.auth.exchangeCodeForSession(code).then(({ error }) => {
      if (error) setMessage(error.message);
      else setReady(true);
    });
  }, [code]);

  const handleSave = async () => {
    const invalid = validatePassword(password);
    if (invalid) return setMessage(invalid);
    try {
      await updatePassword(password);
      router.replace('/');
    } catch (e) {
      setMessage(e instanceof Error ? e.message : '変更できませんでした');
    }
  };

  return (
    <ScreenContainer title="新しいパスワード">
      <TextField label="新しいパスワード（8文字以上）" value={password} onChangeText={setPassword}
        secureToggle showText="表示" hideText="非表示" autoCapitalize="none" />
      <PrimaryButton title="変更する" onPress={handleSave} disabled={!ready} />
      {message ? <Text>{message}</Text> : null}
      {!ready ? <PrimaryButton title="戻る" variant="outline" onPress={() => router.replace('/')} /> : null}
    </ScreenContainer>
  );
}