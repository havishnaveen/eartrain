import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.eartrain.mobile',
  appName: 'EarTrain',
  webDir: 'dist',

  ios: {
    contentInset: 'never',
    backgroundColor: '#050608',
    allowsLinkPreview: false,
  },

  server: {
    allowNavigation: ['*.supabase.co'],
  },

  plugins: {
    SplashScreen: {
      launchShowDuration: 800,
      backgroundColor: '#ffffff',
      backgroundColorDark: '#050608',
      showSpinner: false,
    },
  },
};

export default config;
