import { ExpoConfig, ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: config.name!,
  slug: config.slug!,
  plugins: [
    ['react-native-maps', {
      iosGoogleMapsApiKey: process.env.GOOGLE_MAPS_IOS_API_KEY,
      androidGoogleMapsApiKey: process.env.GOOGLE_MAPS_ANDROID_API_KEY,
    }],
    ['expo-location', {
      locationWhenInUsePermission: 'NAGORYで現在地を表示するために位置情報を使用します。',
    }],
    "expo-router",
  ],
});