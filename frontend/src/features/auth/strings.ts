// 画面の文言をまとめた場所。5言語対応のとき、ここを言語ごとに分ける想定。
// 「(仮)」は要件に明記がなく、ワイヤーフレームで仮置きした文言。
export const strings = {
  common: {
    show: '表示',
    hide: '非表示',
    email: 'メールアドレス',
    password: 'パスワード',
    passwordConfirm: 'パスワード（確認）',
  },
  login: {
    title: 'ログイン',
    submit: 'ログイン',
    forgot: 'パスワードをお忘れの方はこちら',
    register: 'アカウントをお持ちでない方は新規登録',
  },
  register: {
    title: 'アカウント作成',
    username: 'ユーザー名',
    usernamePlaceholder: '例）hikari',
    passwordPlaceholder: '8文字以上',
    passwordConfirmPlaceholder: 'もう一度入力',
    terms: '利用規約',
    privacy: 'プライバシーポリシー',
    agreeSuffix: 'に同意する',
    submit: 'アカウントを作成',
    goLogin: 'すでにアカウントをお持ちの方はログイン',
  },
  reset: {
    title: 'パスワード再設定',
    sendCode: '確認コードを送る',
    codeSent: '確認コードを送信しました（仮）',
    code: '確認コード',
    codePlaceholder: '6桁のコード',
    codeHint: '確認コードには有効期限があります',
    newPassword: '新しいパスワード',
    newPasswordConfirm: '新しいパスワード（確認）',
    submit: '再設定する',
    backToLogin: 'ログインに戻る',
  },
  errors: {
    required: (name: string) => `${name}を入力してください`,
    emailFormat: 'メールアドレスの形式が正しくありません',
    passwordShort: 'パスワードは8文字以上で入力してください',
    passwordMismatch: 'パスワードが一致しません',
    termsRequired: '利用規約への同意が必要です',
    codeFormat: '確認コードは6桁の数字で入力してください',
  },
} as const;
