import { Stack } from 'expo-router';
import { AuthProvider, useAuth } from '../features/auth/AuthProvider';

function RootNavigator() {
  const { session, loading, needsOnboarding } = useAuth();
  if (loading) return null; // 保存済みのログイン状態を読み込み中

  return (
    <Stack>
      <Stack.Protected guard={!!session && needsOnboarding}>
        <Stack.Screen name="onboarding" />
      </Stack.Protected>
      <Stack.Protected guard={!!session && !needsOnboarding}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="posts/[id]" />
        <Stack.Screen name="posts/editor" />
        <Stack.Screen name="posts/location-picker" />
        <Stack.Screen name="boards/[id]" />
        <Stack.Screen name="boards/create" />
        <Stack.Screen name="profile/settings" />
        <Stack.Screen name="profile/blocked" />
        <Stack.Screen name="moderation/report-block" />
      </Stack.Protected>
      <Stack.Protected guard={!session}>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Screen name="update-password" options={{ headerShown: false }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}