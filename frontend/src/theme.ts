// 画面の見た目の共通設定。色や余白はここだけで決める（仮の配色。デザインが決まったらここを直す）
export const colors = {
  background: '#FFFFFF',
  text: '#1F1B3A',
  textSub: '#6B6880',
  placeholder: '#9A97AE',
  border: '#C9C7D8',
  primary: '#6D5FD0',
  primaryDisabled: '#C7C3E6',
  onPrimary: '#FFFFFF',
  error: '#D93636',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  input: 10,
  button: 24,
} as const;
