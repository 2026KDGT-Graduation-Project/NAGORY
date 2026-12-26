import { useState } from 'react';
import { View } from 'react-native';

import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenContainer } from '../../components/ScreenContainer';
import { TextField } from '../../components/TextField';
import { TextLink } from '../../components/TextLink';
import { strings } from './strings';
import { useTouched } from './useTouched';
import { validateEmail, validateRequired } from './validation';

type Props = {
  /** 入力が正しいときだけ呼ばれる。ログイン処理は別 Issue でここにつなぐ */
  onSubmit?: (email: string, password: string) => void;
  onForgotPassword?: () => void;
  onRegister?: () => void;
};

// SCR-01 ログイン（見た目のみ）
export function LoginScreen({ onSubmit, onForgotPassword, onRegister }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const t = useTouched<'email' | 'password'>();

  const emailError = validateEmail(email);
  const passwordError = validateRequired(password, strings.common.password);

  const handleSubmit = () => {
    t.markSubmitted();
    if (!emailError && !passwordError) onSubmit?.(email.trim(), password);
  };

  return (
    <ScreenContainer title={strings.login.title}>
      <TextField
        label={strings.common.email}
        placeholder="example@mail.com"
        value={email}
        onChangeText={setEmail}
        onBlur={() => t.touch('email')}
        error={t.show('email') ? emailError : null}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
      />
      <TextField
        label={strings.common.password}
        value={password}
        onChangeText={setPassword}
        onBlur={() => t.touch('password')}
        error={t.show('password') ? passwordError : null}
        secureToggle
        showText={strings.common.show}
        hideText={strings.common.hide}
        autoCapitalize="none"
        autoComplete="current-password"
      />
      <PrimaryButton title={strings.login.submit} onPress={handleSubmit} />
      <View style={{ gap: 16, alignItems: 'center', marginTop: 8 }}>
        <TextLink title={strings.login.forgot} onPress={onForgotPassword} />
        <TextLink title={strings.login.register} onPress={onRegister} />
      </View>
    </ScreenContainer>
  );
}
