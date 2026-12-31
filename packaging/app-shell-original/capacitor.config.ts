import type { CapacitorConfig } from '@capacitor/cli';
const config: CapacitorConfig = {
  appId: 'com.elioweng.foliaoriginal',
  appName: 'Folia Original',
  webDir: 'www',
  backgroundColor: '#0b0b10',
  ios: { contentInset: 'never', limitsNavigationsToAppBoundDomains: false },
  plugins: { CapacitorHttp: { enabled: true } },
};
export default config;
