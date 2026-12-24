import app from './version.json';

export const SITE = {
  name: 'chronocopy',
  url: 'https://chronocopy.github.io/',
  title: 'chronocopy: versioned Mac backup to your NAS',
  description:
    'Free, open source Mac backup to your NAS: chronocopy copies only what changed and lets you bring back your files as they were on an earlier day.',
  keywords: [
    'Mac backup',
    'NAS backup',
    'SMB backup',
    'versioned backup',
    'incremental backup',
    'snapshot backup',
    'command line backup tool'
  ],
  lang: 'en',
  locale: 'en_US',
  themeColor: '#16191F',
  repository: 'https://github.com/chronocopy/app',
  install: 'brew install chronocopy/tap/chronocopy',
  /** The released version of the program, written by `npm run sync:llms` */
  version: app.version
} as const;
