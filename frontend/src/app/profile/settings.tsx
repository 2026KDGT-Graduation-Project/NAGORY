import { PlaceholderScreen } from '../../components/PlaceholderScreen';

export default function Screen() {
  return <PlaceholderScreen code="SCR-06" title="プロフィール設定" actions={[{"label":"ブロック済み一覧","href":"/profile/blocked"},{"label":"ログアウト","href":"/login"}]} />;
}
