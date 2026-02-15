import type { App, Component } from 'vue'

export const globalComponents: Record<string, Component> = {
  Icon: defineAsyncComponent(() => import('@/components/icon/index.vue')),
  AppDialog: defineAsyncComponent(() => import('@/components/dialog/index.vue')),
}

export const setupComponents = (app: App) => {
  Object.entries(globalComponents).forEach(([name, component]) => {
    app.component(name, component)
  })
}
