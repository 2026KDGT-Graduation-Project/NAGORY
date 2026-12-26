import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenContainer } from '../../components/ScreenContainer';
import { TextField } from '../../components/TextField';
import { TextLink } from '../../components/TextLink';
import { colors, spacing } from '../../theme';
import { strings } from './strings';
import { useTouched } from './useTouched';
import {
  validateEmail,
  validatePassword,
  validatePasswordConfirm,
  validateRequired,
} from './validation';

type Props = {
  /** 入力が正しいときだけ呼ばれる。登録処理は別 Issue でここにつなぐ */
  onSubmit?: (input: { username: string; email: string; password: string }) => void;
  onBack?: () => void;
  onGoLogin?: () => void;
  onOpenTerms?: () => void;
  onOpenPrivacy?: () => void;
};

type Field = 'username' | 'email' | 'password' | 'confirm' | 'agree';

// SCR-02 ユーザー登録（見た目のみ）
export function RegisterScreen({
  onSubmit,
  onBack,
  onGoLogin,
  onOpenTerms,
  onOpenPrivacy,
}: Props) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [agreed, setAgreed] = useState(false);
  const t = useTouched<Field>();

  const usernameError = validateRequired(username, strings.register.username);
  const emailError = validateEmail(email);
  const passwordError = validatePassword(password);
  const confirmError = validatePasswordConfirm(password, confirm);
  const agreeError = agreed ? null : strings.errors.termsRequired;

  const handleSubmit = () => {
    t.markSubmitted();
    if (!usernameError && !emailError && !passwordError && !confirmError && agreed) {
      onSubmit?.({ username: username.trim(), email: email.trim(), password });
    }
  };

  return (
    <ScreenContainer title={strings.register.title} onBack={onBack}>
      <TextField
        label={strings.register.username}
        placeholder={strings.register.usernamePlaceholder}
        value={username}
        onChangeText={setUsername}
        onBlur={() => t.touch('username')}
        error={t.show('username') ? usernameError : null}
        autoCapitalize="none"
        autoCorrect={false}
      />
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
        label={strings.common.passwordConfirm}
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

      <View style={styles.agreeBlock}>
        <View style={styles.agreeRow}>
          <Pressable
            onPress={() => {
              setAgreed((a) => !a);
              t.touch('agree');
            }}
            hitSlop={8}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: agreed }}
            style={[styles.box, agreed ? styles.boxChecked : null]}
          >
            {agreed ? <Text style={styles.check}>✓</Text> : null}
          </Pressable>
          <Text style={styles.agreeText}>
            <Text style={styles.agreeLink} onPress={onOpenTerms}>
              {strings.register.terms}
            </Text>
            ・
            <Text style={styles.agreeLink} onPress={onOpenPrivacy}>
              {strings.register.privacy}
            </Text>
            {strings.register.agreeSuffix}
          </Text>
        </View>
        {t.show('agree') && agreeError ? (
          <Text style={styles.error}>{agreeError}</Text>
        ) : null}
      </View>

      {/* 同意するまでは押せない */}
      <PrimaryButton
        title={strings.register.submit}
        onPress={handleSubmit}
        disabled={!agreed}
      />
      <View style={{ alignItems: 'center', marginTop: 8 }}>
        <TextLink title={strings.register.goLogin} onPress={onGoLogin} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  agreeBlock: { gap: spacing.xs },
  agreeRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  box: {
    width: 22,
    height: 22,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxChecked: { backgroundColor: colors.primary, borderColor: colors.primary },
  check: { color: colors.onPrimary, fontSize: 14, fontWeight: '700' },
  agreeText: { flex: 1, fontSize: 14, color: colors.text },
  agreeLink: { color: colors.primary, textDecorationLine: 'underline' },
  error: { fontSize: 12, color: colors.error },
});
