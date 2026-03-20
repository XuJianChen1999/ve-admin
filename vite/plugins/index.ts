import { resolve } from 'node:path'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import { visualizer } from 'rollup-plugin-visualizer'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import oxlint from 'vite-plugin-oxlint'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import dependenciesPlugin from './vite-plugin-deps-map'

const createVitePlugins = (isBuild: boolean) => {
  return [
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
        configFile: '../../.oxlintrc.json',
      }),
    AutoImport({
      imports: [
        'vue',
        'vue-router',
        'pinia',
        {
          vue: [
            'CSSProperties',
            'ComponentCustomProperties',
            'GlobalComponents',
          ],
        },
      ],
      include: [/\.[tj]sx?$/, /\.vue$/, /\.vue\?vue/],
      dts: isBuild ? false : '../../auto-import.d.ts',
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      dts: isBuild ? false : '../../components.d.ts',
      dirs: ['src/components'],
      extensions: ['vue', 'tsx', 'ts'],
      include: [/\.vue$/, /\.vue\?vue/, /\.ts$/],
      resolvers: [ElementPlusResolver()],
    }),
    createSvgIconsPlugin({
      // eslint-disable-next-line no-undef
      iconDirs: [resolve(process.cwd(), '../../src/assets/svg')],
      symbolId: 'svg-icon-[dir]-[name]',
    }),
    visualizer({
      open: true,
      brotliSize: true,
    }),
  ]
}

export default createVitePlugins
