import type { ComponentRender } from '@/components/x-markdown/interface'
import type { VNode } from 'vue'
import { h } from 'vue'
import { isFunc } from '@/utils/type'
import { XProviderContextKey } from '@/components/x-markdown/components/provider/context'

type RenderKey = 'control' | 'toolbar'
type RenderComponentName = 'codeHighlight' | 'mermaid'
type ComponentRenderType = ComponentRender | undefined
type UseRenderReturn = {
  renderedControl: ComputedRef<VNode | null>
  renderedToolbar: ComputedRef<VNode | null>
}

// 渲染code、mermaid中header区域的左右两侧部分
const renderComponent = (
  render: ComponentRenderType,
  key: RenderKey,
  props?: Record<string, unknown>
): VNode | null => {
  const component = render?.[key]
  if (!component) return null

  // () => VNode
  if (isFunc(component)) {
    if (component.length === 0) {
      return (component as () => VNode)()
    }
    // (props) => VNode，传递 props
    return (component as (props: Record<string, unknown>) => VNode)(props || {})
  }

  // 组件或函数式组件
  return h(component as Parameters<typeof h>[0], props)
}

const useRender = (
  componentName: RenderComponentName,
  props?: Record<string, unknown>
): UseRenderReturn => {
  const xProviderContext = inject(XProviderContextKey, {} as any)
  const renderKey = componentName === 'codeHighlight' ? 'codeRender' : 'mermaidRender'
  const render = xProviderContext[renderKey] as ComponentRenderType
  console.log("🚀 ~ useRender ~ render:", render)

  const renderedControl = computed(() => renderComponent(render, 'control', props))
  const renderedToolbar = computed(() => renderComponent(render, 'toolbar', props))

  return {
    renderedControl,
    renderedToolbar,
  }
}

export default useRender
