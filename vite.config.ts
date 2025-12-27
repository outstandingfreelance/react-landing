import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { patchCssModules } from 'vite-css-modules'
import { resolve } from 'path'
import VitePluginBrowserSync from 'vite-plugin-browser-sync'




// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
  VitePluginBrowserSync(),
  patchCssModules()
  ],
  css: {
    // Your existing CSS Modules configuration
    modules: {
      // localsConvention: 'camelCase',
      localsConvention: (className) => {
        // Кастомная логика преобразования
        return className.replace(/-([a-z])/g, (g) => g[1].toUpperCase())
      },
      generateScopedName: '[name]__[local]___[hash:base64:5]',
    },
    preprocessorOptions: {
      scss: {
        additionalData: `
          @import "swiper/css";
          @import "swiper/css/bundle";
        `
      }
    }

  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src') // Опционально: для удобных импортов
    }
  }

})
