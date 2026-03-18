/*
 * @Author: Xujianchen
 * @Date: 2026-03-18 14:56:50
 * @LastEditTime: 2026-03-18 15:07:09
 * @LastEditors: Xujianchen
 * @Description: 自动生成 dependencies 映射的 Vite 插件, 用于动态加载 node_modules 模块
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

export default function dependenciesPlugin() {
  let deps: Record<string, string> = {}

  return {
    name: 'vite-plugin-deps-map',
    configResolved(config: any) {
      const pkgPath = resolve(config.root, 'package.json')
      const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'))
      deps = pkg.dependencies || {}
    },
    transform(code: string, id: string) {
      if (id.endsWith('src/utils/load.ts')) {
        // 生成 dependencies 映射代码
        const depsKeys = Object.keys(deps)
        const depsMapCode = `const __depsMap__ = {
  ${depsKeys.map((dep) => `'${dep}': () => import('${dep}')`).join(',\n  ')}
}`

        // 插入映射代码
        return code.replace('// __DEPS_MAP__', depsMapCode)
      }
      return code
    },
  }
}
