import { UserConfig, defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import eslint from '@nabla/vite-plugin-eslint';
import { thirdPartyLicenses } from '@city-of-helsinki/license-notices';

import { thirdPartyLicensesConfig } from './scripts/thirdPartyLicenses.config.mts';
import { sentryVitePlugin } from '@sentry/vite-plugin';
import packageJson from './package.json' with { type: 'json' };

export default defineConfig({
  base: '/',
  envPrefix: 'REACT_APP_',
  plugins: [
    react(),
    {
      ...eslint(),
      apply: 'serve',
    },
    thirdPartyLicenses(thirdPartyLicensesConfig),
    sentryVitePlugin({
      silent: true,
      applicationKey: packageJson.name,
      telemetry: false,
      sourcemaps: {
        disable: true,
      },
      release: {
        create: false,
      },
    }),
  ] as UserConfig['plugins'],
  build: {
    outDir: './build',
    emptyOutDir: true,
    sourcemap: true,
  },
  server: {
    host: true,
    port: 3000,
  },
  preview: {
    port: 3000,
  },
});
