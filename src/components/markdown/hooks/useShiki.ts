/*
 * @Author: Xujianchen
 * @Date: 2026-04-01 09:51:43
 * @LastEditTime: 2026-04-01 21:17:42
 * @LastEditors: Xujianchen
 * @Description: Shiki 高亮代码
 */
import type { BaseMarkdownProps, MarkdownThemeKey } from '@/components/markdown/types'
import ShikiManager from '@/components/markdown/components/code/helper/manager'

/* 渲染 Shiki 选项 */
export interface RenderShikiOptions extends Omit<BaseMarkdownProps, 'theme'> {
  enableLineNumbers?: boolean
  isDark: boolean
  darkKey?: MarkdownThemeKey
  lightKey?: MarkdownThemeKey
}

/* Shiki Return 类型 */
export interface UseShikiReturn {
  html: Ref<string>
  isLoading: Ref<boolean>
  highlight: (options: RenderShikiOptions) => Promise<void>
  dispose: () => void
}

// 全局引用计数，确保 Shiki 实例在所有组件卸载后才销毁
let referenceCount = 0

export const useShiki = (): UseShikiReturn => {
  referenceCount++

  const html = ref<string>('')
  const isLoading = ref<boolean>(false)

  // 高亮代码
  const highlight = async (options: RenderShikiOptions) => {
    isLoading.value = true
    const content = options.content || ''
    try {
      html.value = await ShikiManager.render(
        content,
        options.lang || 'text',
        options.isDark! ? options.darkKey! : options.lightKey!,
        options.enableLineNumbers || false
      )
    } catch (error) {
      console.error('[useShiki Error]:', error)
      // 降级显示原始内容
      html.value = `<pre><code>${content}</code></pre>`
    } finally {
      isLoading.value = false
    }
  }

  const dispose = () => {
    referenceCount = 0
    isLoading.value = false
    ShikiManager.dispose()
  }

  onUnmounted(() => {
    referenceCount--
    if (referenceCount === 0) {
      isLoading.value = false
      ShikiManager.dispose()
    }
  })

  return {
    html,
    isLoading,
    highlight,
    dispose,
  }
}

