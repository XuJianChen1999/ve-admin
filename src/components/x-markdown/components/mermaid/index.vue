<template>
  <div
    v-if="children"
    :class="mergedCls"
    :style="{ ...style, ...contextConfig.style, ...contextConfig.styles?.root, ...styles.root }"
  >
    <mermaid-header v-if="header !== null" ref="headerRef" v-bind="props">
      <template #actions="{ items }">
        <slot name="actions" :items="items" />
      </template>
    </mermaid-header>

    <mermaid-content :ref="changeContentRef" v-bind="props" :render-type="renderType" />

    <mermaid-code-view v-bind="props" :render-type="renderType" />
  </div>
</template>

<script setup lang="ts" name="Mermaid">
import type {
  MermaidProps,
  MermaidEmits,
  MermaidExposed,
} from '@/components/x-markdown/types/mermaid'
import {
  ComponentNameMap,
  MermaidRenderMap,
  RENDER_TYPE_KEY,
} from '@/components/x-markdown/types/enum'
import { clsx } from 'clsx'
import { inject } from 'vue'
import { useComponentConfig } from '@/components/x-markdown/hooks/useComponentConfig'
import { useEmitBus } from '@/components/x-markdown/hooks/useEmitBus'
import { COMPONENTS_INSTANCE } from '@/components/x-markdown/types/enum'
import {
  MERMAID_COPY,
  MERMAID_RENDER_TYPE_CHANGE,
  MERMAID_ZOOM_IN,
  MERMAID_ZOOM_OUT,
  MERMAID_RESET,
  MERMAID_DOWNLOAD,
  MERMAID_FULLSCREEN,
} from '@/components/x-markdown/types/emit'
import MermaidHeader from './components/header/index.vue'
import MermaidContent from './components/content/index.vue'
import MermaidCodeView from './components/code-view/index.vue'
import type { VNodeRef } from 'vue'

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
const emits = defineEmits<MermaidEmits>()

const contextConfig = useComponentConfig(ComponentNameMap.Mermaid)
const { onBatch } = useEmitBus(emits as any)

const renderType = ref<MermaidRenderMap>(MermaidRenderMap.Image)
const headerRef = ref<InstanceType<typeof MermaidHeader> | null>(null)
const contentRef = ref<InstanceType<typeof MermaidContent> | null>(null)
const instance = getCurrentInstance()

// 注册实例到父组件
const registerInstance =
  inject<(name: string, index: number, instance: any) => void>(COMPONENTS_INSTANCE)
onMounted(() => {
  if (registerInstance && props.instanceIndex !== undefined) {
    registerInstance('Mermaid', props.instanceIndex, {
      contentEl: contentRef.value?.contentEl ?? null,
      scale: contentRef.value?.scale ?? 1,
      position: contentRef.value?.position ?? { x: 0, y: 0 },
      reset: handleReset,
      download: handleDownload,
      zoomIn: handleZoomIn,
      zoomOut: handleZoomOut,
      renderMermaid: () => contentRef.value?.renderMermaid(),
      handleFullscreen,
    })
  }
})

provide(RENDER_TYPE_KEY, renderType)

onBatch({
  [MERMAID_COPY]: (code) => emits('copy', code),
  [MERMAID_RENDER_TYPE_CHANGE]: (value) => handleRenderTypeChange(value),
  [MERMAID_ZOOM_IN]: () => handleZoomIn(),
  [MERMAID_ZOOM_OUT]: () => handleZoomOut(),
  [MERMAID_RESET]: () => handleReset(),
  [MERMAID_DOWNLOAD]: () => handleDownload(),
  [MERMAID_FULLSCREEN]: () => handleFullscreen(),
})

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

const handleFullscreen = () => {
  headerRef.value?.handleFullscreen()
}

const changeContentRef: VNodeRef = (exposed) => {
  contentRef.value = exposed as InstanceType<typeof MermaidContent>
  instance!.exposed = {
    ...(exposed as InstanceType<typeof MermaidContent>),
    handleFullscreen,
  }
}

defineExpose({} as MermaidExposed)
</script>
