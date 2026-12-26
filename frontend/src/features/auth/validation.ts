import { strings } from './strings';

// 入力チェック。問題があれば赤字で出す文言を返し、問題なければ null を返す。
// ※ 見た目だけの段階。サーバーに聞くチェック（登録済みか等）は後の Issue で行う。

export function validateRequired(value: string, name: string): string | null {
  return value.trim() === '' ? strings.errors.required(name) : null;
}

export function validateEmail(value: string): string | null {
  const empty = validateRequired(value, strings.common.email);
  if (empty) return empty;
  return /^\S+@\S+\.\S+$/.test(value.trim()) ? null : strings.errors.emailFormat;
}

export function validatePassword(value: string): string | null {
  const empty = validateRequired(value, strings.common.password);
  if (empty) return empty;
  return value.length >= 8 ? null : strings.errors.passwordShort;
}

export function validatePasswordConfirm(
  password: string,
  confirm: string,
): string | null {
  const empty = validateRequired(confirm, strings.common.passwordConfirm);
  if (empty) return empty;
  return password === confirm ? null : strings.errors.passwordMismatch;
}

export function validateCode(value: string): string | null {
  const empty = validateRequired(value, strings.reset.code);
  if (empty) return empty;
  return /^\d{6}$/.test(value.trim()) ? null : strings.errors.codeFormat;
}
