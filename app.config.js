// app.config.js — CommonJS formatı (EAS ile uyumlu)
module.exports = ({ config }) => ({
  ...config,
  name: 'Mersin Tenis',
  slug: 'mersin-tenis',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'light',
  splash: {
    image: './assets/splash.png',
    resizeMode: 'contain',
    backgroundColor: '#1a7a1a',
  },
  assetBundlePatterns: ['**/*'],
  ios: {
    supportsTablet: false,
  },
  android: {
    adaptiveIcon: {
      foregroundImage: './assets/adaptive-icon.png',
      backgroundColor: '#1a7a1a',
    },
    package: 'com.mersintenis.app',
    versionCode: 1,
    config: {
      googleMaps: {
        apiKey: process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY || '',
      },
    },
    permissions: [
      'android.permission.ACCESS_FINE_LOCATION',
      'android.permission.ACCESS_COARSE_LOCATION',
      'android.permission.RECEIVE_BOOT_COMPLETED',
      'android.permission.VIBRATE',
    ],
  },
  plugins: [
    'expo-location',
    [
      'expo-notifications',
      { color: '#1a7a1a' },
    ],
  ],
  extra: {
    firebaseApiKey:            process.env.EXPO_PUBLIC_FIREBASE_API_KEY || '',
    firebaseAuthDomain:        process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
    firebaseProjectId:         process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || '',
    firebaseStorageBucket:     process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
    firebaseMessagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
    firebaseAppId:             process.env.EXPO_PUBLIC_FIREBASE_APP_ID || '',
    eas: {
      projectId: 'e6cd226a-60f5-444f-a2ef-c5c82759a5e1',
    },
  },
});
