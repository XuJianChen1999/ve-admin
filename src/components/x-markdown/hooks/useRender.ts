import type { ComponentRender } from '@/components/x-markdown/types'
import type { ProviderProps } from '@/components/x-markdown/types/context'
import type { VNode } from 'vue'
import { h } from 'vue'
import { isFunc } from '@/utils/type'
import { PROVIDER_CONTEXT_KEY, ComponentNameMap } from '@/components/x-markdown/types/enum'

type RenderKey = 'control' | 'toolbar'
type RenderComponentName = (typeof ComponentNameMap)[keyof typeof ComponentNameMap]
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

export const useRender = (
  componentName: RenderComponentName,
  props?: Record<string, unknown>
): UseRenderReturn => {
  const xProviderContext = inject(PROVIDER_CONTEXT_KEY, {} as ProviderProps)
  const renderKey =
    componentName === ComponentNameMap.CodeHighlight ? 'codeRender' : 'mermaidRender'
  const render = xProviderContext[renderKey] as ComponentRenderType

  const renderedControl = computed(() => renderComponent(render, 'control', props))
  const renderedToolbar = computed(() => renderComponent(render, 'toolbar', props))

  return {
    renderedControl,
    renderedToolbar,
  }
}

export default useRender
