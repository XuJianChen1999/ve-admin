<!--
 * @Author: Xujianchen
 * @Date: 2026-04-10 10:05:45
 * @LastEditTime: 2026-04-13 21:55:02
 * @LastEditors: Xujianchen
 * @Description: 
-->
<template>
  <div
    v-if="children"
    :class="mergedCls"
    :style="{ ...style, ...contextConfig.style, ...contextConfig.styles?.root, ...styles.root }"
  >
    <!-- Header -->
    <mermaid-header
      v-if="header !== null"
      v-bind="props"
      @copy="emits('copy', children)"
      @render-type-change="handleRenderTypeChange"
      @zoom-in="handleZoomIn"
      @zoom-out="handleZoomOut"
      @reset="handleReset"
      @download="handleDownload"
    >
      <template #actions="{ items }">
        <slot name="actions" :items="items" />
      </template>
    </mermaid-header>

    <!-- Content -->
    <mermaid-content ref="contentRef" v-bind="props" :render-type="renderType" />

    <!-- Code View -->
    <mermaid-code-view v-bind="props" :render-type="renderType" @copy="$emit('copy', children)" />
  </div>
</template>

<script setup lang="ts" name="Mermaid">
import type { MermaidProps } from '@/components/x-markdown/types/mermaid'
import { ComponentNameMap, MermaidRenderMap, RENDER_TYPE_KEY } from '@/components/x-markdown/types/enum'
import { clsx } from 'clsx'
import useComponentConfig from '@/components/x-markdown/hooks/useComponentConfig'
import MermaidHeader from './components/header/index.vue'
import MermaidContent from './components/content/index.vue'
import MermaidCodeView from './components/code-view/index.vue'

defineOptions({ name: 'Mermaid' })
const props = withDefaults(defineProps<MermaidProps>(), {
  header: undefined,
  prefixCls: undefined,
  style: undefined,
  className: '',
  highlightProps: () => ({}),
  config: () => ({}),
  actions: () => ({}),
  classNames: () => ({}),
  styles: () => ({}),
})
const emits = defineEmits<{
  (e: 'copy', code: string): void
}>()

const contextConfig = useComponentConfig(ComponentNameMap.Mermaid)

const renderType = ref<MermaidRenderMap>(MermaidRenderMap.Image)
const contentRef = ref<InstanceType<typeof MermaidContent> | null>(null)

provide(RENDER_TYPE_KEY, renderType)

const mergedCls = computed(() =>
  clsx(
    'x-markdown-mermaid',
    contextConfig.className,
    contextConfig.classNames?.root,
    props.className,
    props.classNames.root
  )
)

const handleRenderTypeChange = (value: MermaidRenderMap) => {
  renderType.value = value
  props.onRenderTypeChange?.(value)
}

const handleReset = () => {
  contentRef.value?.reset()
}

const handleDownload = async () => {
  await contentRef.value?.download()
}

const handleZoomIn = () => {
  contentRef.value?.zoomIn()
}

const handleZoomOut = () => {
  contentRef.value?.zoomOut()
}

defineExpose({
  reset: handleReset,
  download: handleDownload,
  zoomIn: handleZoomIn,
  zoomOut: handleZoomOut,
})
</script>
