<template>
  <!-- 块级代码（有语言或明确标记为block） -->
  <div v-if="block && children" ref="containerRef" :class="mergedCls" :style="mergedStyle">
    <code-header
      v-if="children"
      v-bind="props"
      v-model:isExpand="isExpand"
      @code-preview="handlePreview"
      @expand="handleExpand"
    />
    <div v-show="isExpand" :class="codeCls" :style="codeStyle">
      <el-scrollbar :max-height="blockCodeMaxHeight">
        <code v-html="highlightedCode"></code>
      </el-scrollbar>
    </div>
  </div>

  <!-- 行内代码 -->
  <code v-else>
    <span :style="inlineCodeStyle" v-html="highlightedCode"></span>
  </code>

  <!-- 预览 & 运行代码 -->
  <code-preview ref="previewRef" :lang="lang" :children="children" />
</template>

<script setup lang="ts" name="CodeHighlight">
import type { CodeProps, CodeEmits, CodeExposed } from '@/components/x-markdown/types/code'
import { clsx } from 'clsx'
import { registerHighlightLanguages, highlightCode } from '@/components/x-markdown/core/highlight'
import {
  ComponentNameMap,
  TokenTypeMap,
  COMPONENTS_INSTANCE,
} from '@/components/x-markdown/types/enum'
import { CODE_EXPAND } from '@/components/x-markdown/types/emit'
import { useComponentConfig } from '@/components/x-markdown/hooks/useComponentConfig'
import { useEmitBus } from '@/components/x-markdown/hooks/useEmitBus'
import CodeHeader from '@/components/x-markdown/components/code/components/header/index.vue'
import CodePreview from '@/components/x-markdown/components/code/components/preview/index.vue'

defineOptions({ name: 'CodeHighlight', inheritAttrs: false })
const props = withDefaults(defineProps<CodeProps>(), {
  lang: '',
  block: true,
  classNames: () => ({}),
  styles: () => ({}),
  inlineCodeStyle: () => ({
    color: 'var(--el-color-primary)',
  }),
  prismLightMode: true,
  enableHighlight: true,
  showCollapse: true,
  blockCodeMaxHeight: 300,
})
const emits = defineEmits<CodeEmits>()

const containerRef = useTemplateRef<HTMLElement>('containerRef')
const contextConfig = useComponentConfig(ComponentNameMap.CodeHighlight)
const { dispatch } = useEmitBus()

// 注册实例到父组件
const registerInstance =
  inject<(name: string, index: number, instance: any) => void>(COMPONENTS_INSTANCE)
onMounted(() => {
  if (registerInstance && props.instanceIndex !== undefined) {
    registerInstance(ComponentNameMap.CodeHighlight, props.instanceIndex, {
      container: containerRef,
      highlightCode,
      handlePreview,
    })
  }
})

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
  console.log(previewRef.value)

  previewRef.value?.open()
}

const handleExpand = (value: boolean) => {
  emits(CODE_EXPAND, value)
  dispatch(CODE_EXPAND, value)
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
