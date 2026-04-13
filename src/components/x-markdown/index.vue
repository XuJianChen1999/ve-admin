<template>
  <div ref="containerRef" :class="mergedCls" :style="containerStyle">
    <template v-for="(item, index) in renderedContent || []" :key="index">
      <component :is="item" v-if="!isString(item)" />
      <template v-else>{{ item }}</template>
    </template>
  </div>
  <debug-panel v-if="debug" />
</template>

<script setup lang="ts">
import type { XMarkdownProps } from '@/components/x-markdown/interface'
import { clsx } from 'clsx'
import { resolveTailContent } from '@/components/x-markdown/helper/tail'
import { renderKatex, hasKatexContent } from '@/components/x-markdown/plugins/katex/index.tsx'
import { isString, isObject } from '@/utils/type'
import { Themes } from '@/constant'
import { useConfigStore } from '@/stores/modules/config'
import useStreaming from '@/components/x-markdown/hooks/useStream'
import Parser from '@/components/x-markdown/helper/Parser'
import Renderer from '@/components/x-markdown/helper/Renderer'
import Code from '@/components/x-markdown/components/code/index.vue'
import Mermaid from '@/components/x-markdown/components/mermaid/index.vue'
import DebugPanel from '@/components/x-markdown/components/debug-panel/index.vue'

const props = defineProps<XMarkdownProps>()

const configStore = useConfigStore()
const containerRef = useTemplateRef<HTMLDivElement>('containerRef')
const { output, processStreaming } = useStreaming({
  streaming: props.streaming,
  components: props.components,
})

const displayContent = ref<string>(output.value)
const markdownTheme = ref(props.theme ?? Themes.Light)
const TailComponent =
  isObject(props.streaming?.tail) && props.streaming.tail.component
    ? props.streaming.tail.component
    : undefined
const defaultComponents = {
  code: markRaw(Code),
  mermaid: markRaw(Mermaid),
}

watch(
  [() => props.content, () => props.streaming?.hasNextChunk],
  async ([newContent, hasNext]) => {
    const text = newContent || ''
    if (!isString(text)) {
      console.error(`X-Markdown: input must be string, not ${typeof text}.`)
      displayContent.value = ''
      return
    }
    displayContent.value = hasNext ? processStreaming(text) : text

    if (!hasNext) return
    await nextTick()
    const el = containerRef.value
    el && el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  },
  { immediate: true }
)
watch(
  () => configStore.config.theme,
  (newVal) => {
    console.log(newVal)
    markdownTheme.value = newVal
  },
  { immediate: true }
)

// const theme = computed(() => props.theme ?? context.theme ?? 'light')
const tailContent = computed(() => resolveTailContent(props.streaming?.tail))
const mergedCls = computed(() =>
  clsx('x-markdown', `x-markdown-${markdownTheme.value}`, props.rootClassName, props.className)
)
const shouldShowTail = computed(() => !!props.streaming?.hasNextChunk && tailContent.value)
const mergedComponents = computed(() => {
  const TailElement = shouldShowTail.value
    ? TailComponent
      ? h(TailComponent, { content: tailContent.value })
      : h('span', { class: 'xmd-tail' }, tailContent.value)
    : null

  return {
    ...defaultComponents,
    ...(props.components && { ...props.components }),
    ...(TailElement && { 'xmd-tail': () => TailElement }),
  }
})
const parser = computed(() => {
  let baseConfig = props.config || {}
  const {
    paragraphTag,
    openLinksInNewTab,
    protectCustomTagNewlines,
    escapeRawHtml,
    content,
    children,
  } = toRefs(props)
  if (hasKatexContent(content.value || children.value || '')) {
    baseConfig = {
      ...baseConfig,
      extensions: renderKatex(),
    }
  }
  return new Parser({
    markedConfig: baseConfig,
    paragraphTag: paragraphTag.value,
    openLinksInNewTab: openLinksInNewTab.value,
    components: mergedComponents.value,
    protectCustomTagNewlines: protectCustomTagNewlines.value,
    escapeRawHtml: escapeRawHtml.value,
  })
})
const renderer = computed(
  () =>
    new Renderer({
      components: mergedComponents.value,
      dompurifyConfig: props.dompurifyConfig,
      streaming: props.streaming,
    })
)
const htmlString = computed(() => {
  if (!displayContent.value) return ''
  return parser.value.parse(displayContent.value, { injectTail: !!shouldShowTail.value })
})
const renderedContent = computed(() =>
  htmlString.value ? renderer.value.render(htmlString.value) : null
)
const containerStyle = computed(() => ({
  width: 'calc(100% - 40px)',
  height: props.height || '500px',
  backgroundColor: 'var(--el-fill-color-blank)',
  padding: '20px',
  borderRadius: 'var(--el-border-radius-base)',
  ...props.style,
}))
</script>

<style lang="scss">
@import './styles/index.scss';
</style>
