import type { MermaidConfig } from 'mermaid'
import { useThrottleFn } from '@vueuse/core'
import { isString } from '@/utils/type'

interface UseMermaidOptions {
  id?: string
  theme?: MermaidConfig['theme']
  config?: Partial<MermaidConfig>
}

interface MdMermaidConfig extends MermaidConfig {
  id: string
}

const loadMermaid = async () => {
  if (typeof window === 'undefined') return null

  const mermaidModule = await import('mermaid')
  return mermaidModule.default
}

let mermaidContainer: HTMLElement | null = null
const getMermaidContainer = (): HTMLElement => {
  if (!mermaidContainer) {
    mermaidContainer = document.querySelector('.mermaid-container') as HTMLElement
    if (!mermaidContainer) {
      mermaidContainer = document.createElement('div') as HTMLElement
      mermaidContainer.ariaHidden = 'true'
      mermaidContainer.style.maxHeight = '0'
      mermaidContainer.style.opacity = '0'
      mermaidContainer.style.overflow = 'hidden'
      mermaidContainer.classList.add('mermaid-container')
      document.body.append(mermaidContainer)
    }
  }

  return mermaidContainer
}

const useMermaid = (content: string | Ref<string>, options: ComputedRef<UseMermaidOptions>) => {
  const mermaidConfig = computed<MdMermaidConfig>(() => {
    const optionsValue = options.value
    const dftOptions: UseMermaidOptions = {
      id: 'mermaid',
      config: {},
    }
    return {
      ...dftOptions,
      suppressErrorRendering: true,
      startOnLoad: false,
      securityLevel: 'loose' as MermaidConfig['securityLevel'],
      theme: (optionsValue.theme || 'default') as MermaidConfig['theme'],
      ...optionsValue,
      id: optionsValue.id ?? 'mermaid',
    }
  })

  const data = ref<string>('')
  const error = ref<unknown>(null)

  const throttledRender = useThrottleFn(
    async () => {
      const contentValue = isString(content) ? content : content.value
      if (!contentValue?.trim()) {
        data.value = ''
        error.value = null
        return
      }
      try {
        const mermaidInstance = await loadMermaid()
        const configOptions = mermaidConfig.value
        if (!mermaidInstance) {
          data.value = contentValue
          error.value = null
          return
        }

        // 语法校验
        const isValid = await mermaidInstance.parse(contentValue.trim())
        if (!isValid) {
          console.log('Mermaid parse error: Invalid syntax')
          data.value = ''
          error.value = new Error('Mermaid parse error: Invalid syntax')
          return
        }
        // 初始化 mermaid 配置
        mermaidInstance.initialize(configOptions)
        const renderId = `${configOptions.id}-${Math.random().toString(36).substr(2, 9)}`
        const container = getMermaidContainer()
        const { svg } = await mermaidInstance.render(renderId, contentValue, container)
        data.value = svg
        error.value = null
      } catch (err) {
        console.log('Mermaid render error:', err)
        data.value = ''
        error.value = err
      }
    },
    300,
    true,
    true
  )

  // 监听内容变化，自动触发渲染
  watch(
    () => [isString(content) ? content : content.value, mermaidConfig.value],
    () => throttledRender(),
    { immediate: true }
  )

  return {
    data,
    error,
    throttledRender,
  }
}

export default useMermaid
