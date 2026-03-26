type Recordable<T = any> = Record<string, T>

interface ViteEnv {
  VITE_USER_NODE_ENV: 'development' | 'production' | 'test'
  VITE_ROUTER_MODE: 'hash' | 'history'
  VITE_BUILD_COMPRESS: 'gzip' | 'brotli' | 'gzip,brotli' | 'none'
  VITE_DROP_CONSOLE: boolean
  VITE_PROXY: [string, string][]
}

export const wrapperEnv = (envConf: Recordable): ViteEnv => {
  const result: Recordable = {}

  for (const envName of Object.keys(envConf)) {
    let realName: any = (envConf[envName] as string).replace(/\\n/g, '\n')
    realName = realName === 'true' ? true : realName === 'false' ? false : realName
    if (envName === 'VITE_PORT') realName = Number(realName)
    if (envName === 'VITE_PROXY') {
      try {
        realName = JSON.parse(realName)
      } catch {}
    }
    result[envName] = realName
  }

  return result as ViteEnv
}
