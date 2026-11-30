import React from 'react';
import { createRoot } from 'react-dom/client';
// eslint-disable-next-line import-x/no-namespace
import * as Sentry from '@sentry/react';

import './index.css';
import './utils/i18n';
import BrowserApp from './BrowserApp';
import { beforeSend, beforeSendTransaction } from './utils/sentry';
import packageJson from '../package.json' with { type: 'json' };

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    _env_: any;
  }
}

if (window._env_.REACT_APP_SENTRY_DSN) {
  Sentry.init({
    dsn: window._env_.REACT_APP_SENTRY_DSN,
    environment: window._env_.REACT_APP_SENTRY_ENVIRONMENT,
    release: window._env_.REACT_APP_SENTRY_RELEASE,
    integrations: [
      Sentry.browserTracingIntegration(),
      Sentry.replayIntegration(),
      Sentry.thirdPartyErrorFilterIntegration({
        filterKeys: [packageJson.name],
        behaviour: 'drop-error-if-exclusively-contains-third-party-frames',
      }),
    ],
    tracesSampleRate: Number.parseFloat(
      window._env_.REACT_APP_SENTRY_TRACES_SAMPLE_RATE || '0'
    ),
    tracePropagationTargets: (
      window._env_.REACT_APP_SENTRY_TRACE_PROPAGATION_TARGETS || ''
    ).split(','),
    replaysSessionSampleRate: Number.parseFloat(
      window._env_.REACT_APP_SENTRY_REPLAYS_SESSION_SAMPLE_RATE || '0'
    ),
    replaysOnErrorSampleRate: Number.parseFloat(
      window._env_.REACT_APP_SENTRY_REPLAYS_ON_ERROR_SAMPLE_RATE || '0'
    ),
    ignoreErrors: ['Failed to get logout endpoint'],
    beforeSend: beforeSend,
    beforeSendTransaction: beforeSendTransaction,
  });
}

// Create a root instance
const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Failed to find the root element');
const root = createRoot(rootElement);

// Render the app through the root
root.render(<BrowserApp />);
