interface ModuleCache {
  __moduleCache__?: Map<string, any>
}
declare const window: Window & ModuleCache

// vite插件自动生成的 dependencies 映射, 这里只处理dependencies中的模块
declare const __depsMap__: Record<string, () => Promise<any>> | undefined

/**
 * @description 动态加载 JS 模块并获取导出对象
 * @param {string} src 脚本地址，支持完整 URL 和 node_modules 路径
 * @returns {Promise<any>} 模块导出对象
 */
export const loadModule = async (src: string): Promise<any> => {
  if (!window.__moduleCache__) {
    window.__moduleCache__ = new Map()
  }
  const moduleCache = window.__moduleCache__!

  if (moduleCache.has(src)) {
    return moduleCache.get(src)
  }

  const isExternal = src.startsWith('http://') || src.startsWith('https://')
  // node_modules 路径
  if (!isExternal) {
    // 使用插件自动生成的 __depsMap__ 映射
    const loadModule = __depsMap__?.[src]
    if (!loadModule) {
      throw new Error(`Module ${src} not found in dependencies`)
    }
    const module = await loadModule()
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
