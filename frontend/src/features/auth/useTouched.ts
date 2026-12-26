import { useState } from 'react';

// 「入力欄から離れたあと」か「送信ボタンを押したあと」だけ、エラーを見せるための小さな仕組み。
// 開いた直後から赤字だらけになるのを防ぐ。
export function useTouched<K extends string>() {
  const [touched, setTouched] = useState<Partial<Record<K, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);

  return {
    show: (key: K) => submitted || touched[key] === true,
    touch: (key: K) => setTouched((t) => ({ ...t, [key]: true })),
    markSubmitted: () => setSubmitted(true),
  };
}
