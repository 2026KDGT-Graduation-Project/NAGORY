import { PlaceholderScreen } from '../../components/PlaceholderScreen';

export default function Screen() {
  return <PlaceholderScreen code="SCR-12" title="掲示板詳細" actions={[{"label":"通報・ブロック","href":"/moderation/report-block"}]} />;
}
