import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'
import createVitePlugins from './vite/plugins/index'
import buildConfig from './vite/build'

// https://cn.vite.dev
export default defineConfig((command) => {
  const isBuild = command.mode === 'production'

  return {
    plugins: createVitePlugins(isBuild),
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
      extensions: ['.ts', '.tsx', '.vue'],
    },
    build: buildConfig,
    optimizeDeps: {
      include: ['vue', 'vue-router', 'pinia', 'element-plus', 'dayjs', 'echarts', 'xlsx', 'jszip'],
    },
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ['console.log'],
        passes: 2,
      },
      format: {
        comments: false,
      },
    },
  }
})
