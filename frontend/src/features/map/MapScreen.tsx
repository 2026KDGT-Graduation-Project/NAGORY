import MapView, { PROVIDER_GOOGLE } from 'react-native-maps';
import { StyleSheet } from 'react-native';

export function MapScreen() {
  return (
    <MapView
      provider={PROVIDER_GOOGLE}
      style={StyleSheet.absoluteFill}
      initialRegion={{
        latitude: 35.68,
        longitude: 139.76,
        latitudeDelta: 30,
        longitudeDelta: 30,
      }}
    />
  );
}