<template>
  <provider v-bind="providerProps">
    <div ref="containerRef" :class="mergedCls" :style="containerStyle">
      <template v-for="(item, index) in renderedContent || []" :key="index">
        <component :is="item" v-if="!isString(item)" />
        <template v-else>{{ item }}</template>
      </template>
    </div>
    <debug-panel v-if="debug" />
  </provider>
</template>

<script setup lang="ts">
import type { XMarkdownProps } from '@/components/x-markdown/interface'
import { clsx } from 'clsx'
import { useConfigStore } from '@/stores/modules/config'
import { resolveTailContent } from '@/components/x-markdown/helper/tail'
import { renderKatex, hasKatexContent } from '@/components/x-markdown/plugins/katex/index.tsx'
import { isString, isObject } from '@/utils/type'
import Parser from '@/components/x-markdown/core/Parser'
import Renderer from '@/components/x-markdown/core/Renderer'
import useStreaming from '@/components/x-markdown/hooks/useStream'
import Provider from '@/components/x-markdown/components/provider/index.vue'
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
const markdownTheme = ref(props.theme ?? 'light')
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
  (newVal) => (markdownTheme.value = newVal),
  { immediate: true }
)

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
      codeRender: props.codeRender,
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
  height: props.height || '500px',
  ...props.style,
}))
const providerProps = computed(() => ({
  ...props,
  theme: markdownTheme.value,
  mergedCls: mergedCls.value,
  containerStyle: containerStyle.value,
  renderedContent: renderedContent.value,
}))
</script>

<style lang="scss">
@import './styles/index.scss';
</style>
