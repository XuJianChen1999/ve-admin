<template>
  <!-- 块级代码（有语言或明确标记为block） -->
  <div v-if="block && children" ref="containerRef" :class="mergedCls" :style="mergedStyle">
    <code-header
      v-if="children"
      v-bind="props"
      v-model:isExpand="isExpand"
      @preview="handlePreview"
    />
    <span v-show="isExpand" :class="codeCls" :style="codeStyle">
      <code v-html="highlightedCode"></code>
    </span>
  </div>

  <!-- 行内代码 -->
  <code v-else>
    <span v-html="highlightedCode"></span>
  </code>

  <!-- 预览 & 运行代码 -->
  <code-preview :lang="lang" :children="children" ref="previewRef" />
</template>

<script setup lang="ts" name="CodeHighlight">
import type { CodeProps, CodeExposed } from '@/components/x-markdown/types/code'
import { clsx } from 'clsx'
import { registerHighlightLanguages, highlightCode } from '@/components/x-markdown/core/highlight'
import { ComponentNameMap, TokenTypeMap } from '@/components/x-markdown/types/enum'
import CodeHeader from '@/components/x-markdown/components/code/components/header/index.vue'
import CodePreview from '@/components/x-markdown/components/code/components/preview/index.vue'
import useComponentConfig from '@/components/x-markdown/hooks/useComponentConfig'

defineOptions({ name: 'CodeHighlight', inheritAttrs: false })
const props = withDefaults(defineProps<CodeProps>(), {
  lang: '',
  block: true,
  classNames: () => ({}),
  styles: () => ({}),
  prismLightMode: true,
  enableHighlight: true,
  showCollapse: true,
})

const containerRef = useTemplateRef<HTMLElement>('containerRef')
const contextConfig = useComponentConfig(ComponentNameMap.CodeHighlight)

const highlightedCode = ref<string>('')
const isExpand = ref<boolean>(true)
const previewRef = ref<typeof CodePreview | null>(null)
let hljsReady = false

const updateHighlight = async () => {
  if (props.enableHighlight && props.lang && !hljsReady) {
    await registerHighlightLanguages()
    hljsReady = true
  }
  highlightedCode.value = highlightCode({
    code: props.children!,
    language: props.lang,
    enableHighlight: props.enableHighlight,
  })
}

if (props.enableHighlight && props.lang) {
  updateHighlight()
} else {
  highlightedCode.value = highlightCode({
    code: props.children!,
    language: props.lang,
    enableHighlight: props.enableHighlight,
  })
}

const getPrefixCls = (suffix: string, customizePrefixCls?: string) => {
  if (customizePrefixCls) return customizePrefixCls
  return `x-markdown-${suffix}`
}

const handlePreview = () => {
  previewRef.value?.open()
}

watch([() => props.children, () => props.lang, () => props.enableHighlight], () => {
  if (props.enableHighlight && props.lang) {
    updateHighlight()
  } else {
    highlightedCode.value = highlightCode({
      code: props.children!,
      language: props.lang,
      enableHighlight: props.enableHighlight,
    })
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
    props.lang === TokenTypeMap.Mermaid && `${prefixCls.value}-code-mermaid`,
    contextConfig.classNames?.code,
    props.classNames.code
  )
)
const codeStyle = computed(() => ({
  ...contextConfig.styles?.code,
  ...props.styles?.code,
}))

defineExpose<CodeExposed>({
  container: containerRef,
  highlightCode,
  handlePreview,
})
</script>
