import { PlaceholderScreen } from '../../components/PlaceholderScreen';

export default function Screen() {
  return <PlaceholderScreen code="SCR-01" title="ログイン" actions={[{"label":"ユーザー登録","href":"/register"},{"label":"パスワード再設定","href":"/reset-password"},{"label":"メイン地図へ","href":"/"}]} />;
}
