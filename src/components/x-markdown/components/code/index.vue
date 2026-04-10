<template>
  <!-- 块级代码（有语言或明确标记为block） -->
  <div v-if="block && children" ref="containerRef" :class="mergedCls" :style="mergedStyle">
    <code-header v-if="children" v-bind="props" v-model:isExpand="isExpand" />
    <span v-show="isExpand" :class="codeCls" :style="codeStyle">
      <code v-html="highlightedCode"></code>
    </span>
  </div>

  <!-- 行内代码 -->
  <code v-else>
    <span v-html="highlightedCode"></span>
  </code>
</template>

<script setup lang="ts" name="CodeHighlighter">
import type { CodeProps } from '@/components/x-markdown/interface/code'
import { clsx } from 'clsx'
import { escapeCodeHtml } from '@/components/x-markdown/helper/escape'
import { registerHighlightLanguages } from '@/components/x-markdown/helper/highlight'
import hljs from 'highlight.js/lib/core'
import CodeHeader from '@/components/x-markdown/components/code/components/header/index.vue'
import useComponentConfig from '@/components/x-markdown/hooks/useComponentConfig'

defineOptions({ name: 'CodeHighlighter' })
const props = withDefaults(defineProps<CodeProps>(), {
  lang: '',
  block: true,
  classNames: () => ({}),
  styles: () => ({}),
  prismLightMode: true,
  enableHighlight: true,
})

const containerRef = useTemplateRef<HTMLElement>('containerRef')
const contextConfig = useComponentConfig('codeHighlighter')

const highlightedCode = ref<string>('')
const isExpand = ref<boolean>(true)
let hljsReady = false

const highlightCode = () => {
  const { children, lang, enableHighlight } = props
  const normalCode = escapeCodeHtml(children!)
  if (!children) {
    return normalCode
  }

  // 如果不需要高亮，直接返回转义后的原始代码
  if (!enableHighlight || !lang) {
    return normalCode
  }

  try {
    // FIXME: 流式输出时 lang 可能不完整（如 'javas' 而非 'javascript'），需要验证语言是否已注册
    if (!hljs.getLanguage(lang)) {
      return normalCode
    }

    const code = children.replace(/\n$/, '')
    const result = hljs.highlight(code, { language: lang, ignoreIllegals: true })
    // 按行分割，添加 line-marker class 用于行号显示
    // mermaid 语言不添加 line-marker（不显示行号）
    if (lang === 'mermaid') {
      return result.value
    }
    return result.value
      .split('\n')
      .map((line) => `<span class="line-marker">${line}</span>`)
      .join('\n')
  } catch {
    return normalCode
  }
}

const updateHighlight = async () => {
  if (props.enableHighlight && props.lang && !hljsReady) {
    await registerHighlightLanguages()
    hljsReady = true
  }
  highlightedCode.value = highlightCode()
}

if (props.enableHighlight && props.lang) {
  updateHighlight()
} else {
  highlightedCode.value = highlightCode()
}

const getPrefixCls = (suffix: string, customizePrefixCls?: string) => {
  if (customizePrefixCls) return customizePrefixCls
  return `x-markdown-${suffix}`
}

watch([() => props.children, () => props.lang, () => props.enableHighlight], () => {
  if (props.enableHighlight && props.lang) {
    updateHighlight()
  } else {
    highlightedCode.value = highlightCode()
  }
})

const prefixCls = computed(() => getPrefixCls('code-highlight', props.prefixCls))
const mergedCls = computed(() =>
  clsx(
    props.lang ? prefixCls.value : '',
    contextConfig.className,
    props.className,
    contextConfig.classNames?.root,
    props.classNames.root
  )
)
const mergedStyle = computed(() => ({
  ...contextConfig.style,
  ...props.styles?.root,
  ...props.style,
}))
const codeCls = computed(() =>
  clsx(
    `${prefixCls.value}-code`,
    props.lang === 'mermaid' && `${prefixCls.value}-code-mermaid`,
    contextConfig.classNames?.code,
    props.classNames.code
  )
)
const codeStyle = computed(() => ({
  ...contextConfig.styles?.code,
  ...props.styles?.code,
}))

defineExpose({
  focus: () => {
    containerRef.value?.focus()
  },
})
</script>
