import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius } from '../theme';

type Props = {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
  /** solid = 塗りつぶし, outline = 枠線だけ */
  variant?: 'solid' | 'outline';
};

export function PrimaryButton({
  title,
  onPress,
  disabled = false,
  variant = 'solid',
}: Props) {
  const outline = variant === 'outline';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.base,
        outline ? styles.outline : styles.solid,
        disabled && !outline ? styles.solidDisabled : null,
        disabled && outline ? styles.outlineDisabled : null,
        pressed && !disabled ? styles.pressed : null,
      ]}
    >
      <Text style={[styles.text, outline ? styles.textOutline : styles.textSolid]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    borderRadius: radius.button,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  solid: { backgroundColor: colors.primary },
  solidDisabled: { backgroundColor: colors.primaryDisabled },
  outline: { borderWidth: 1, borderColor: colors.primary },
  outlineDisabled: { borderColor: colors.primaryDisabled },
  pressed: { opacity: 0.85 },
  text: { fontSize: 16, fontWeight: '600' },
  textSolid: { color: colors.onPrimary },
  textOutline: { color: colors.primary },
});
