import { useState } from 'react';
import { Text } from 'react-native';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenContainer } from '../../components/ScreenContainer';
import { TextField } from '../../components/TextField';
import { TextLink } from '../../components/TextLink';
import { strings } from './strings';
import { validateEmail } from './validation';

type Props = {
  onSend: (email: string) => Promise<void>;
  onBack: () => void;
  onGoLogin: () => void;
};

export function PasswordResetScreen({ onSend, onBack, onGoLogin }: Props) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState('');
  const emailError = validateEmail(email);

  const handleSend = async () => {
    setSubmitted(true);
    if (emailError) return;
    try {
      await onSend(email.trim());
      setMessage('メールを送りました。この端末でリンクを開いてください');
    } catch (e) {
      setMessage(e instanceof Error ? e.message : '送信できませんでした');
    }
  };

  return (
    <ScreenContainer title={strings.reset.title} onBack={onBack}>
      <TextField label={strings.common.email} value={email} onChangeText={setEmail}
        error={submitted ? emailError : null} keyboardType="email-address" autoCapitalize="none" />
      <PrimaryButton title="再設定メールを送る" onPress={handleSend} />
      {message ? <Text>{message}</Text> : null}
      <TextLink title={strings.reset.backToLogin} onPress={onGoLogin} />
    </ScreenContainer>
  );
}