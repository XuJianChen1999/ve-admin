import { isFunc, isObject } from '@/utils/type'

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

      if (isFunc(content)) return content()
      if (isObject(content)) return h(content)

      return content
    }
  },
})

export const lazyRenderElementPlus = (compName: string, callback?: Function) => {
  return defineAsyncComponent(async () => {
    const modules = await import('element-plus')
    await callback?.()
    // @ts-ignore
    return modules[compName]
  })
}
