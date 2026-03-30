import type { ProxyOptions } from 'vite'

type ProxyTargetList = Record<string, ProxyOptions>

export const createProxy = (proxyList: string): ProxyTargetList => {
  const result: ProxyTargetList = {}
  const processed = JSON.parse(proxyList.replace(/'/g, '"'))
  for (const [prefix, target] of processed) {
    const targetUrl = new URL(target)
    const domain = targetUrl.origin
    const basePath = targetUrl.pathname

    result[prefix] = {
      target: domain,
      changeOrigin: true,
      ws: true,
      secure: false,
      rewrite: (path) => path.replace(new RegExp(`^${prefix}`), basePath),
    }
  }

  console.log("🚀 ~ createProxy ~ result:", result)

  return result
}
