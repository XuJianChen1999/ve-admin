export const VITE_PROXY = [
  ['/api', 'https://mock.mengxuegu.com/mock/66cd892d05e6fb352280e5c2/apis'],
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
