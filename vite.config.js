import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    VitePWA({
      registerType: 'prompt',
      includeAssets: ['assets/**/*'],
      workbox: {
        // Overrides the defaults to also precache bundled fonts.
        // Defaults: https://vite-pwa-org.netlify.app/guide/static-assets#globpatterns
        // Add extensions here when new bundled asset types need offline support.
        globPatterns: ['**/*.{js,css,html,woff,woff2}'],
      },
      manifest: {
        name: 'Composure',
        short_name: 'Composure',
        description: "A simple notepad, that's it.",
        start_url: '/',
        display: 'standalone',
        theme_color: '#FAFBFB',
        background_color: '#FAFBFB',
        icons: [
          { src: 'assets/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
          { src: 'assets/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
      },
    }),
  ],
});
