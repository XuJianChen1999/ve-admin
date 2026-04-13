import type { ComponentRender } from '@/components/x-markdown/interface'
import type { VNode } from 'vue'
import { h } from 'vue'
import { isFunc } from '@/utils/type'
import useComponentConfig from '@/components/x-markdown/hooks/useComponentConfig'

type RenderKey = 'control' | 'toolbar'
type RenderComponentName = 'codeHighlight' | 'mermaid'
type ComponentRenderType = ComponentRender | undefined
type UseRenderReturn = {
  renderedControl: ComputedRef<VNode | null>
  renderedToolbar: ComputedRef<VNode | null>
}

// 渲染code、mermaid中header区域的左右两侧部分
const renderComponent = (render: ComponentRenderType, key: RenderKey): VNode | null => {
  const component = render?.[key]
  if (!component) return null

  // () => VNode
  if (isFunc(component) && component.length === 0) {
    return (component as () => VNode)()
  }

  // 组件或函数式组件
  return h(component as Parameters<typeof h>[0])
}

const useRender = (componentName: RenderComponentName): UseRenderReturn => {
  const contextConfig = useComponentConfig(componentName)
  const renderKey = componentName === 'codeHighlight' ? 'codeRender' : 'mermaidRender'
  const config = contextConfig as { codeRender?: ComponentRender; mermaidRender?: ComponentRender }

  const renderedControl = computed(() => renderComponent(config[renderKey], 'control'))
  const renderedToolbar = computed(() => renderComponent(config[renderKey], 'toolbar'))

  return {
    renderedControl,
    renderedToolbar,
  }
}

export default useRender
