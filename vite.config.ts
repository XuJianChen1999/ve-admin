import { defineConfig, loadEnv } from 'vite'
import { fileURLToPath, URL } from 'node:url'
import { wrapperEnv } from './vite/build/env'
import { createProxy } from './vite/proxy'
import createVitePlugins from './vite/plugins/index'
import buildConfig from './vite/build/config'

// https://cn.vite.dev
export default defineConfig((command) => {
  const isBuild = command.mode === 'production'
  // eslint-disable-next-line no-undef
  const env = loadEnv(command.mode, process.cwd())
  const viteEnv = wrapperEnv(env)

  return {
    plugins: createVitePlugins(isBuild),
    define: {
      __APP_BASE_NAME__: JSON.stringify('VE Admin'),
    },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
      extensions: ['.ts', '.tsx', '.vue'],
    },
    build: buildConfig,
    server: {
      cors: true,
      proxy: createProxy(viteEnv.VITE_PROXY as unknown as string),
    },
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
