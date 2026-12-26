import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  type TextInputProps,
  View,
} from 'react-native';

import { colors, radius, spacing } from '../theme';

type Props = Omit<TextInputProps, 'style'> & {
  label: string;
  /** 文字列が入っていると、入力欄が赤くなり、下に赤字で表示される */
  error?: string | null;
  /** true にすると、右端に「表示／非表示」の切り替えが付く（パスワード用） */
  secureToggle?: boolean;
  showText?: string;
  hideText?: string;
};

export function TextField({
  label,
  error,
  secureToggle = false,
  showText = '表示',
  hideText = '非表示',
  ...inputProps
}: Props) {
  const [hidden, setHidden] = useState(true);
  const secure = secureToggle ? hidden : inputProps.secureTextEntry;

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputRow, error ? styles.inputRowError : null]}>
        <TextInput
          {...inputProps}
          secureTextEntry={secure}
          placeholderTextColor={colors.placeholder}
          accessibilityLabel={label}
          style={styles.input}
        />
        {secureToggle ? (
          <Pressable
            onPress={() => setHidden((h) => !h)}
            hitSlop={8}
            accessibilityRole="button"
          >
            <Text style={styles.toggle}>{hidden ? showText : hideText}</Text>
          </Pressable>
        ) : null}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.xs },
  label: { fontSize: 13, color: colors.textSub },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.input,
    paddingHorizontal: spacing.md,
    minHeight: 48,
  },
  inputRowError: { borderColor: colors.error },
  input: { flex: 1, fontSize: 16, color: colors.text, paddingVertical: 12 },
  toggle: { fontSize: 14, color: colors.primary, marginLeft: spacing.sm },
  error: { fontSize: 12, color: colors.error },
});
