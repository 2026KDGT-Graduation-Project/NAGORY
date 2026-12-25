import { PlaceholderScreen } from '../../components/PlaceholderScreen';

export default function Screen() {
  return <PlaceholderScreen code="SCR-02" title="ユーザー登録" actions={[{"label":"ログインへ","href":"/login"},{"label":"初期設定へ","href":"/onboarding"}]} />;
}
