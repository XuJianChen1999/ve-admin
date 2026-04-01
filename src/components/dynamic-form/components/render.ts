import type { FormConfig, FormModelType } from '@/components/dynamic-form/types'
import { isFunc, isObject } from '@/utils/type'
import { getNestedValue, setNestedValue } from '../helper/utils'

// 渲染动态表单配置的组件插槽
export const RenderSlot = defineComponent({
  props: {
    content: {
      type: [String, Object, Function] as PropType<any>,
      required: true,
    },
  },
  setup(props) {
    return () => {
      const content = props.content
      if (!content) return null

      if (isFunc(content)) {
        const attrs = useAttrs()
        return content(attrs)
      }
      if (isObject(content)) return h(content)

      return content
    }
  },
})

// 渲染form-item自定义内容
export const RenderCustomComponent = (formData: FormModelType, item: FormConfig) => {
  return defineComponent({
    setup() {
      return () =>
        item.render &&
        item.render!({
          value: getNestedValue(formData, item.prop),
          setValue: (val: any) => setNestedValue(formData, item.prop, val),
          formData,
          item,
        })
    },
  })
}

export const lazyRenderElementPlus = (compName: string, callback?: Function) => {
  return defineAsyncComponent(async () => {
    const modules = await import('element-plus')
    await callback?.()
    // @ts-ignore
    return modules[compName]
  })
}
