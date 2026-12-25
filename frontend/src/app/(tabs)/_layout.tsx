import { router, Tabs } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: true }}>
      <Tabs.Screen name="index" options={{ title: 'マップ' }} />
      <Tabs.Screen
  name="jump"
  options={{ title: 'ジャンプ' }}
  listeners={{
    tabPress: (e) => {
      e.preventDefault();
      router.push('/posts/1'); // 仮の移動先（後でランダム投稿に差し替え）
    },
  }}
/>
<Tabs.Screen
        name="create-trigger"
        options={{
          title: '+',
          tabBarButton: () => (
            <Pressable
              style={styles.centerButton}
              onPress={() => router.push('/posts/editor')}
            >
              <Text style={styles.centerLabel}>+</Text>
            </Pressable>
          ),
        }}
      />
      <Tabs.Screen name="memories" options={{ title: 'メモリー' }} />
      
      <Tabs.Screen name="profile" options={{ title: 'マイページ' }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  centerButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerLabel: {
    fontSize: 24,
    fontWeight: '700',
  },
});