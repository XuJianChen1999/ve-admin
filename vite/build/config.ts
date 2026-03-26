export default {
  target: 'esnext',
  cssCodeSplit: true,
  emptyOutDir: true,
  sourcemap: false,
  chunkSizeWarningLimit: 500,
  minify: 'terser' as const,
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
      manualChunks(id: string) {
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
          'logicflow-vendor': ['node_modules/@logicflow/core', 'node_modules/@logicflow/extension'],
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
}
