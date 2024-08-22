export const VITE_PROXY = [
  ['/apis', 'https://run.mocky.io'],
  ['/api', 'http://192.168.21.68:9800/oa'],
]

export function createViteProxy() {
  const res = {}
  VITE_PROXY.forEach(([prefix, target]) => {
    res[prefix] = {
      target,
      secure: false,
      changeOrigin: true,
      headers: {
        Referer: target,
      },
      rewrite: (path) => path.replace(new RegExp(`^${prefix}`), ''),
    }
  })
  return res
}
