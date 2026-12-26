import { PlaceholderScreen } from '../../components/PlaceholderScreen';

export default function Screen() {
  return <PlaceholderScreen code="SCR-09" title="投稿作成・編集" actions={[{"label":"撮影場所選択","href":"/posts/location-picker"}]} />;
}
