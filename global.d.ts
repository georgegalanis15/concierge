import type messages from '@/messages/en.json';

// Gives type-safe translation keys (based on the English file).
declare module 'next-intl' {
  interface AppConfig {
    Messages: typeof messages;
  }
}
