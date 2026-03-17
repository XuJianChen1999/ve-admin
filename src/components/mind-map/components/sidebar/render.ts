import { h } from 'vue'
import SidebarTrigger from './trigger.vue'

const modules = import.meta.glob('./content/components/*.vue', { eager: true })
const contentComponents = Object.values(modules).map((mod: any) => mod.default || mod)

// 渲染所有 sidebar 组件
export const RenderSidebar = () => {
  return h(
    'div',
    { style: { display: 'contents' } },
    [h(SidebarTrigger), ...contentComponents.map((Component) => h(Component))]
  )
}
