import { router, type Href } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type NavAction = {
  label: string;
  href: Href;
};

type Props = {
  code: string;
  title: string;
  actions?: NavAction[];
};

export function PlaceholderScreen({ code, title, actions = [] }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.code}>{code}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.note}>プレースホルダ（遷移確認用）</Text>

      <View style={styles.actions}>
        {actions.map((action) => (
          <Pressable
            key={`${action.label}-${String(action.href)}`}
            style={styles.button}
            onPress={() => router.push(action.href)}
          >
            <Text style={styles.buttonText}>{action.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 12 },
  code: { fontSize: 13, fontWeight: '700', opacity: 0.6 },
  title: { fontSize: 22, fontWeight: '700' },
  note: { fontSize: 13, opacity: 0.7, marginBottom: 8 },
  actions: { gap: 10 },
  button: { padding: 14, borderRadius: 10, borderWidth: 1, alignItems: 'center' },
  buttonText: { fontSize: 15, fontWeight: '600' },
});