import type { CapacitorConfig } from '@capacitor/cli';
const config: CapacitorConfig = {
  appId: 'com.elioweng.foliaoriginal',
  appName: 'Folia Original',
  webDir: 'www',
  backgroundColor: '#0b0b10',
  ios: { contentInset: 'never', limitsNavigationsToAppBoundDomains: false },
  server: { url: 'https://folia-original.vercel.app/', cleartext: false },
};
export default config;
