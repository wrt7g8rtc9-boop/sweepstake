import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon-192.png', 'icon-512.png', 'apple-touch-icon.png'],
      manifest: {
        name: 'World Cup 2026 Sweepstake',
        short_name: 'Sweepstake',
        description: 'Family World Cup 2026 sweepstake with live scores',
        theme_color: '#08080f',
        background_color: '#08080f',
        display: 'standalone',
        orientation: 'portrait',
        scope: '/',
        start_url: '/',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
          { src: 'apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/api\.football-data\.org\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'football-api-cache',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 },
              networkTimeoutSeconds: 10
            }
          }
        ]
      }
    })
  ]
})
