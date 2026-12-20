import { defineConfig } from 'astro/config';
import { preisjahr } from './src/data/preisjahr.js';

// Ersetzt den Platzhalter __PREISJAHR__ in Quelltexten durch das Preisjahr (src/data/preisjahr.js).
const preisjahrPlatzhalter = {
  name: 'preisjahr-platzhalter',
  enforce: 'pre',
  transform(code, id) {
    if (!code.includes('__PREISJAHR__') || id.includes('node_modules')) return null;
    return { code: code.replaceAll('__PREISJAHR__', preisjahr), map: null };
  },
};

export default defineConfig({
  // Links beim Überfahren/Antippen vorab laden: Seitenwechsel wirken sofort, ohne zusätzliches JavaScript-Framework
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  site: 'https://kernbohr-expert.de',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  vite: { plugins: [preisjahrPlatzhalter] },
});
