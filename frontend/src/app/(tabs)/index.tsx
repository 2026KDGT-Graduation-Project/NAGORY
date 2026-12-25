import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MapScreen } from '../../features/map/MapScreen';

export default function MainMapRoute() {
  return (
    <View style={styles.container}>
      <MapScreen />
      <View style={styles.overlay}>
        <Pressable style={styles.btn} onPress={() => router.push('/posts/1')}>
          <Text style={styles.btnText}>投稿詳細へ</Text>
        </Pressable>
        <Pressable style={styles.btn} onPress={() => router.push('/(auth)/login')}>
          <Text style={styles.btnText}>ログインへ</Text>
        </Pressable>
        <Pressable style={styles.btn} onPress={() => router.push('/boards/1')}>
  <Text style={styles.btnText}>掲示板詳細へ</Text>
</Pressable>
<Pressable style={styles.btn} onPress={() => router.push('/boards/create')}>
  <Text style={styles.btnText}>掲示板作成へ</Text>
</Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  overlay: { position: 'absolute', bottom: 24, left: 16, right: 16, gap: 8 },
  btn: { backgroundColor: '#111827', padding: 12, borderRadius: 8, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700' },
});