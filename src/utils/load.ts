interface ModuleCache {
  __moduleCache__?: Map<string, any>
}
declare const window: Window & ModuleCache

/**
 * @description 动态加载 JS 模块并获取导出对象
 * @param {string} src 脚本地址，支持完整 URL 和 node_modules 路径
 * @returns {Promise<any>} 模块导出对象
 */
export const loadScript = async (src: string): Promise<any> => {
  if (!window.__moduleCache__) {
    window.__moduleCache__ = new Map()
  }
  const moduleCache = window.__moduleCache__!

  if (moduleCache.has(src)) {
    return moduleCache.get(src)
  }

  const isExternal = src.startsWith('http://') || src.startsWith('https://')
  // node_modules 路径直接 import
  if (!isExternal) {
    const module = await import(/* @vite-ignore */ src)
    const result = module.default ? { default: module.default, ...module } : module
    moduleCache.set(src, result)
    return result
  }

  // 外部 URL
  return new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = src
    script.type = 'module'
    script.onload = () => {
      import(src)
        .then((module) => {
          const result = module.default ? { default: module.default, ...module } : module
          moduleCache.set(src, result)
          resolve(result)
        })
        .catch(() => reject(new Error(`Failed to import: ${src}`)))
    }
    script.onerror = () => reject(new Error(`Failed to load script: ${src}`))
    document.head.appendChild(script)
  })
}
