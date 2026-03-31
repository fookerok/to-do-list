import path from 'path'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import tailwindcss from '@tailwindcss/vite'
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['@/assets/scss/main.scss'],
  vite: {
    plugins: [
      tailwindcss(),
      (createSvgIconsPlugin as any)({
        iconDirs: [path.resolve(process.cwd(), 'app/assets/svg')],
        
        symbolId: '[name]',
        
        svgoOptions: {
          plugins: [
            {
              name: 'removeViewBox',
              active: false
            },
            {
              name: 'cleanupIDs',
              active: false
            }
          ]
        },
      }),
    ],
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "@/assets/scss/_variables.scss" as *;'
        }
      }
    }
  },
  
  nitro: {
    compressPublicAssets: false,
    preset: 'static',
  }
})