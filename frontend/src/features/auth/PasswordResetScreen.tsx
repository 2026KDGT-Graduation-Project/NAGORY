import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenContainer } from '../../components/ScreenContainer';
import { TextField } from '../../components/TextField';
import { TextLink } from '../../components/TextLink';
import { colors } from '../../theme';
import { strings } from './strings';
import { useTouched } from './useTouched';
import {
  validateCode,
  validateEmail,
  validatePassword,
  validatePasswordConfirm,
} from './validation';

type Props = {
  /** 「確認コードを送る」を押したとき（メールが正しいときだけ）。送信処理は別 Issue */
  onSendCode?: (email: string) => void;
  /** 入力が正しいときだけ呼ばれる。再設定処理は別 Issue */
  onSubmit?: (input: { email: string; code: string; newPassword: string }) => void;
  onBack?: () => void;
  onGoLogin?: () => void;
};

type Field = 'email' | 'code' | 'password' | 'confirm';

// SCR-03 パスワード再設定（見た目のみ）
export function PasswordResetScreen({
  onSendCode,
  onSubmit,
  onBack,
  onGoLogin,
}: Props) {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const t = useTouched<Field>();

  const emailError = validateEmail(email);
  const codeError = validateCode(code);
  const passwordError = validatePassword(password);
  const confirmError = validatePasswordConfirm(password, confirm);

  const handleSendCode = () => {
    t.touch('email');
    if (emailError) return;
    setCodeSent(true);
    onSendCode?.(email.trim());
  };

  const handleSubmit = () => {
    t.markSubmitted();
    if (!emailError && !codeError && !passwordError && !confirmError) {
      onSubmit?.({ email: email.trim(), code: code.trim(), newPassword: password });
    }
  };

  return (
    <ScreenContainer title={strings.reset.title} onBack={onBack}>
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
      <PrimaryButton
        title={strings.reset.sendCode}
        variant="outline"
        onPress={handleSendCode}
      />
      {codeSent ? <Text style={styles.notice}>{strings.reset.codeSent}</Text> : null}

      <TextField
        label={strings.reset.code}
        placeholder={strings.reset.codePlaceholder}
        value={code}
        onChangeText={setCode}
        onBlur={() => t.touch('code')}
        error={t.show('code') ? codeError : null}
        keyboardType="number-pad"
        maxLength={6}
        autoComplete="one-time-code"
      />
      <Text style={styles.hint}>{strings.reset.codeHint}</Text>

      <TextField
        label={strings.reset.newPassword}
        placeholder={strings.register.passwordPlaceholder}
        value={password}
        onChangeText={setPassword}
        onBlur={() => t.touch('password')}
        error={t.show('password') ? passwordError : null}
        secureToggle
        showText={strings.common.show}
        hideText={strings.common.hide}
        autoCapitalize="none"
        autoComplete="new-password"
      />
      <TextField
        label={strings.reset.newPasswordConfirm}
        placeholder={strings.register.passwordConfirmPlaceholder}
        value={confirm}
        onChangeText={setConfirm}
        onBlur={() => t.touch('confirm')}
        error={t.show('confirm') ? confirmError : null}
        secureToggle
        showText={strings.common.show}
        hideText={strings.common.hide}
        autoCapitalize="none"
        autoComplete="new-password"
      />

      <PrimaryButton title={strings.reset.submit} onPress={handleSubmit} />
      <View style={{ alignItems: 'center', marginTop: 8 }}>
        <TextLink title={strings.reset.backToLogin} onPress={onGoLogin} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  notice: { fontSize: 13, color: colors.primary },
  hint: { fontSize: 12, color: colors.textSub, marginTop: -8 },
});
