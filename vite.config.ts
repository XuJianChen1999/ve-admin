import { defineConfig } from 'vite'
import { resolve } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import { visualizer } from 'rollup-plugin-visualizer'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import oxlint from 'vite-plugin-oxlint'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import dependenciesPlugin from './vite/plugins/vite-plugin-deps-map'

// https://cn.vite.dev
export default defineConfig((command) => {
  const isBuild = command.mode === 'production'

  return {
    plugins: [
      dependenciesPlugin(),
      vue({
        template: {
          compilerOptions: {
            isCustomElement: (tag) => tag.startsWith('cropper-'),
          },
        },
      }),
      vueJsx(),
      !isBuild &&
        oxlint({
          configFile: './.oxlintrc.json',
        }),
      AutoImport({
        imports: ['vue', 'vue-router', 'pinia'],
        include: [/\.[tj]sx?$/, /\.vue$/, /\.vue\?vue/],
        dts: isBuild ? false : './auto-import.d.ts',
        resolvers: [ElementPlusResolver()],
      }),
      Components({
        dts: isBuild ? false : './components.d.ts',
        dirs: ['src/components'],
        extensions: ['vue', 'tsx', 'ts'],
        include: [/\.vue$/, /\.vue\?vue/, /\.ts$/],
        resolvers: [ElementPlusResolver()],
      }),
      createSvgIconsPlugin({
        // eslint-disable-next-line no-undef
        iconDirs: [resolve(process.cwd(), 'src/assets/svg')],
        symbolId: 'svg-icon-[dir]-[name]',
      }),
      visualizer({
        open: true,
        brotliSize: true,
      }),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
      extensions: ['.ts', '.tsx', '.vue'],
    },
    build: {
      target: 'esnext',
      cssCodeSplit: true,
      emptyOutDir: true,
      sourcemap: false,
      chunkSizeWarningLimit: 500,
      minify: 'terser',
      reportCompressedSize: true,
      commonjsOptions: {
        include: [/node_modules/],
        transformMixedEsModules: true,
      },
      rollupOptions: {
        output: {
          chunkFileNames: 'js/[name]-[hash].js',
          entryFileNames: 'js/[name]-[hash].js',
          assetFileNames: '[ext]/[name]-[hash].[ext]',
          compact: true,
          manualChunks(id) {
            // 处理 simple-mind-map 及其子路径（避免 mind-map + mind-map-vendor 重复）
            if (id.includes('node_modules/') && id.includes('simple-mind-map')) {
              return 'mind-map-vendor'
            }

            const chunkGroups = {
              'vue-vendor': ['node_modules/vue'],
              'vue-router-vendor': ['node_modules/vue-router'],
              'pinia-vendor': ['node_modules/pinia'],
              vueuse: ['node_modules/@vueuse'],
              'element-plus': ['node_modules/element-plus'],
              'file-utils': ['node_modules/xlsx', 'node_modules/jszip', 'node_modules/file-saver'],
              'code-tool-utils': [
                'node_modules/jsbarcode',
                'node_modules/qrcode',
                'node_modules/cropperjs',
              ],
              'vue-pdf-embed': ['node_modules/vue-pdf-embed'],
              'echarts-vendor': ['node_modules/echarts'],
              'logicflow-vendor': [
                'node_modules/@logicflow/core',
                'node_modules/@logicflow/extension',
              ],
            }
            for (const [chunkName, patterns] of Object.entries(chunkGroups)) {
              if (patterns.some((pattern) => id.includes(pattern))) {
                return chunkName
              }
            }

            if (id.includes('node_modules')) {
              const moduleName = id.toString().split('node_modules/')[1]?.split('/')[0]?.toString()
              // 跳过巨大型库的回退拆分
              if (['echarts', '@logicflow', 'simple-mind-map'].includes(moduleName)) {
                return undefined
              }
              return moduleName
            }
          },
        },
      },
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
