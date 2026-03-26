import type { ProxyOptions } from 'vite'

type ProxyItem = [string, string]

type ProxyList = ProxyItem[]

type ProxyTargetList = Record<string, ProxyOptions>

export const createProxy = (proxyList: ProxyList = []): ProxyTargetList => {
  const result: ProxyTargetList = {}
  for (const [prefix, target] of proxyList) {
    const httpsReg = /^https:\/\//
    const isHttps = httpsReg.test(target)

    // https://github.com/http-party/node-http-proxy#options
    result[prefix] = {
      target: target,
      changeOrigin: true,
      ws: true,
      rewrite: (path) => path.replace(new RegExp(`^${prefix}`), ''),
      // https is require secure=false
      ...(isHttps ? { secure: false } : {}),
    }
  }

  return result
}
