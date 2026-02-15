import type { App, Directive } from 'vue'

interface DirectiveModule {
  default: Directive
}

const modules = import.meta.glob<DirectiveModule>('./*.ts', { eager: true })

export const setupDirectives = (app: App) => {
  Object.entries(modules).forEach(([path, module]) => {
    const directiveName = path.replace(/^\.\/(.*)\.\w+$/, '$1')
    if (directiveName !== 'index') {
      app.directive(directiveName, module.default)
    }
  })
}
