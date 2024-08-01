import ExternalGlobals from 'rollup-plugin-external-globals'

export default {
  emptyOutDir: true,
  minify: 'terser',
  terserOptions: {
    compress: {
      drop_console: true,
      drop_debugger: true,
    },
  },
  rollupOptions: {
    output: {
      chunkFileNames: 'js/[name]-[hash].js',
      entryFileNames: 'js/[name]-[hash].js',
      assetFileNames: '[ext]/[name]-[hash].[ext]',
      manualChunks(id) {
        if (id.includes('node_modules')) {
          return id
            .toString()
            .split('node_modules/')[1]
            .split('/')[0]
            .toString()
        }
      },
    },
    external: ['@wangeditor/editor'],
    plugins: [
      ExternalGlobals({
        // vue: 'vue',
        '@wangeditor/editor': 'wangEditor',
        // '@element-plus/icons-vue': 'ElementPlusIconsVue',
      }),
    ],
  },
}
