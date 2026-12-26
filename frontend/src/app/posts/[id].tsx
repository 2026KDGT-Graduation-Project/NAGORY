import { PlaceholderScreen } from '../../components/PlaceholderScreen';

export default function Screen() {
  return <PlaceholderScreen code="SCR-08" title="投稿詳細" actions={[{"label":"編集","href":"/posts/editor"},{"label":"通報・ブロック","href":"/moderation/report-block"}]} />;
}
