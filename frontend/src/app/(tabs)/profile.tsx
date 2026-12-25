import { PlaceholderScreen } from '../../components/PlaceholderScreen';

export default function Screen() {
  return <PlaceholderScreen code="SCR-05" title="マイページ" actions={[{"label":"プロフィール設定","href":"/profile/settings"},{"label":"投稿詳細","href":"/posts/1"}]} />;
}
