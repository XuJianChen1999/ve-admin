<template>
  <provider v-bind="providerProps">
    <div ref="containerRef" :class="mergedCls" :style="containerStyle">
      <template v-for="(item, index) in renderedContent || []" :key="index">
        <component
          v-if="!isString(item)"
          :is="item"
          :ref="(el: any) => setComponentRef(item, index, el)"
        />
        <template v-else>{{ item }}</template>
      </template>
      <div
        v-show="showBackTop"
        :style="{
          bottom: `calc(${containerStyle.height} / 2 - 30px)`,
        }"
        class="x-markdown-back-top flex"
        @click="scrollToTop"
      >
        <icon name="arrow-up" svg color="#fff" />
      </div>
    </div>
    <debug-panel v-if="debug" />
  </provider>
</template>

<script setup lang="ts">
import type { XMarkdownProps, XMarkdownEmits } from '@/components/x-markdown/types'
import { clsx } from 'clsx'
import { useConfigStore } from '@/stores/modules/config'
import { Themes } from '@/constant/index'
import { resolveTailContent } from '@/components/x-markdown/helper/tail'
import { renderKatex, hasKatexContent } from '@/components/x-markdown/plugins/katex/index.tsx'
import { isString, isObject } from '@/utils/type'
import { useStream } from '@/components/x-markdown/hooks/useStream'
import { useEmitBus } from '@/components/x-markdown/hooks/useEmitBus'
import { COMPONENTS_INSTANCE, ComponentNameMap } from '@/components/x-markdown/types/enum'
import {
  CODE_COPY,
  CODE_PREVIEW,
  CODE_EXPAND,
  MERMAID_COPY,
  MERMAID_RENDER_TYPE_CHANGE,
  MERMAID_ZOOM_IN,
  MERMAID_ZOOM_OUT,
  MERMAID_RESET,
  MERMAID_DOWNLOAD,
} from '@/components/x-markdown/types/emit'
import { imageSkeleton, linkSkeleton, tableSkeleton } from '@/components/x-markdown/core/skeleton'
import Parser from '@/components/x-markdown/core/Parser'
import Renderer from '@/components/x-markdown/core/Renderer'
import Provider from '@/components/x-markdown/components/provider/index.vue'
import Code from '@/components/x-markdown/components/code/index.vue'
import Mermaid from '@/components/x-markdown/components/mermaid/index.vue'
import DebugPanel from '@/components/x-markdown/components/debug-panel/index.vue'

const props = defineProps<XMarkdownProps>()
const emits = defineEmits<XMarkdownEmits>()

// 组件实例映射 - 使用 shallowRef 避免深度响应式
const codeInstances = shallowRef<Record<string | number, any>>({})
const mermaidInstances = shallowRef<Record<string | number, any>>({})
const defaultComponents = {
  code: markRaw(Code),
  mermaid: markRaw(Mermaid),
  'link-skeleton': linkSkeleton,
  'image-skeleton': imageSkeleton,
  'table-skeleton': tableSkeleton,
}

const configStore = useConfigStore()
const containerRef = useTemplateRef<HTMLDivElement>('containerRef')

const showBackTop = ref(false)
const scrollToTop = () => {
  containerRef.value?.scrollTo({ top: 0, behavior: 'smooth' })
}
const handleScroll = () => {
  showBackTop.value = (containerRef.value?.scrollTop ?? 0) > 200
}
onMounted(() => {
  containerRef.value?.addEventListener('scroll', handleScroll)
})
onUnmounted(() => {
  containerRef.value?.removeEventListener('scroll', handleScroll)
})
const { output, processStreaming } = useStream({
  streaming: props.streaming,
  components: defaultComponents,
})
const { onBatch } = useEmitBus(emits as any)

// 注册子组件实例
const registerComponentInstance = (name: string, index: number, instance: any) => {
  if (name === ComponentNameMap.CodeHighlight) {
    codeInstances.value[index] = instance
  } else if (name === ComponentNameMap.Mermaid) {
    mermaidInstances.value[index] = instance
  }
}

// 收集组件实例（通过 ref）
const setComponentRef = (_: VNode, index: number, el: any) => {
  if (!el) return
  // 如果 el.$ 存在，说明是组件实例
  if (el.$) {
    const name = el.$.type?.name
    if (name === ComponentNameMap.CodeHighlight) {
      codeInstances.value[index] = el.$.exposed || el
    } else if (name === ComponentNameMap.Mermaid) {
      mermaidInstances.value[index] = el.$.exposed || el
    }
  }
}

onBatch({
  [CODE_COPY]: (code) => emits('copy', code),
  [CODE_PREVIEW]: () => emits(CODE_PREVIEW),
  [CODE_EXPAND]: (value: boolean) => emits(CODE_EXPAND, value),
  [MERMAID_COPY]: (code) => emits('copy', code),
  [MERMAID_RENDER_TYPE_CHANGE]: (value) => emits(MERMAID_RENDER_TYPE_CHANGE, value),
  [MERMAID_ZOOM_IN]: () => emits(MERMAID_ZOOM_IN),
  [MERMAID_ZOOM_OUT]: () => emits(MERMAID_ZOOM_OUT),
  [MERMAID_RESET]: () => emits(MERMAID_RESET),
  [MERMAID_DOWNLOAD]: () => emits(MERMAID_DOWNLOAD),
})

const displayContent = ref<string>(output.value)
const markdownTheme = ref(props.theme ?? Themes.Light)
const TailComponent =
  isObject(props.streaming?.tail) && props.streaming.tail.component
    ? props.streaming.tail.component
    : undefined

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

// 提供给子组件的注册函数
provide(COMPONENTS_INSTANCE, registerComponentInstance)

defineExpose({
  codeInstances: codeInstances.value,
  mermaidInstances: mermaidInstances.value,
})
</script>

<style lang="scss">
@import './styles/index.scss';
</style>
