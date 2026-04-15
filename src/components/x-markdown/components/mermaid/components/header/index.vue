<template>
  <div v-if="header !== null" :class="headerCls" :style="headerStyle">
    <component v-if="renderedControl" :is="renderedControl" />
    <el-segmented
      v-else
      v-model="renderType"
      :options="[
        { label: '图表', value: MermaidRenderMap.Image },
        { label: '代码', value: MermaidRenderMap.Code },
      ]"
      @change="notify(MERMAID_RENDER_TYPE_CHANGE, renderType)"
    />
    <component v-if="renderedToolbar" :is="renderedToolbar" />
    <div v-else class="flex">
      <template v-if="renderType === MermaidRenderMap.Image">
        <template v-if="actions.enableDownload !== false">
          <div class="icon-box" @click="notify(MERMAID_DOWNLOAD)">
            <icon name="download" svg />
          </div>
          <el-divider direction="vertical"></el-divider>
        </template>
        <div class="icon-box" @click="handleFullscreen">
          <icon :name="isFullscreen ? 'fullscreen-exit' : 'fullscreen'" svg />
        </div>
        <div v-if="actions.enableZoom !== false" class="icon-box" @click="notify(MERMAID_ZOOM_IN)">
          <icon name="zoom-in" svg />
        </div>
        <div v-if="actions.enableZoom !== false" class="icon-box" @click="notify(MERMAID_ZOOM_OUT)">
          <icon name="zoom-out" svg />
        </div>
        <div v-if="actions.enableZoom !== false" class="icon-box" @click="notify(MERMAID_RESET)">
          <icon name="aim" size="16" />
        </div>
      </template>
      <template v-else>
        <div
          v-if="actions.enableCopy !== false"
          :class="['icon-box', { 'copy-success': isCopySuccess }]"
          @click="handleCopyCode($event)"
        >
          <icon :name="isCopySuccess ? 'check' : 'copy'" :svg="!isCopySuccess" />
        </div>
      </template>
      <slot name="actions" :items="actions.customActions || []" />
    </div>
  </div>
</template>

<script setup lang="ts" name="MermaidHeader">
import type { MermaidProps, MermaidEmits } from '@/components/x-markdown/types/mermaid'
import {
  ComponentNameMap,
  MermaidRenderMap,
  RENDER_TYPE_KEY,
} from '@/components/x-markdown/types/enum'
import { clsx } from 'clsx'
import { copyToClipboard, toggleFullScreen } from '@/utils/utils'
import { useRender } from '@/components/x-markdown/hooks/useRender'
import { useComponentConfig } from '@/components/x-markdown/hooks/useComponentConfig'
import { notify } from '@/components/x-markdown/hooks/useEmitBus'
import {
  MERMAID_COPY,
  MERMAID_RENDER_TYPE_CHANGE,
  MERMAID_ZOOM_IN,
  MERMAID_ZOOM_OUT,
  MERMAID_RESET,
  MERMAID_DOWNLOAD,
  MERMAID_FULLSCREEN,
} from '@/components/x-markdown/types/emit'

defineOptions({ name: 'MermaidHeader' })
const props = withDefaults(defineProps<MermaidProps>(), {
  actions: () => ({}),
})
const emits = defineEmits<MermaidEmits>()

const renderType = inject<Ref<MermaidRenderMap>>(RENDER_TYPE_KEY, ref(MermaidRenderMap.Image))

const contextConfig = useComponentConfig(ComponentNameMap.Mermaid)
const { renderedControl, renderedToolbar } = useRender(ComponentNameMap.Mermaid, props)

const isCopySuccess = ref<boolean>(false)
const isFullscreen = ref<boolean>(false)

const headerCls = computed(() =>
  clsx('x-markdown-mermaid-header', contextConfig.classNames?.header, props.classNames?.header)
)
const headerStyle = computed(() => ({
  ...contextConfig.styles?.header,
  ...props.styles?.header,
}))

const handleFullscreen = () => {
  isFullscreen.value = !isFullscreen.value
  notify(MERMAID_FULLSCREEN, isFullscreen.value)
  const target = document.querySelector('.x-markdown-mermaid')

  target && toggleFullScreen(target as HTMLElement)
}

const handleCopyCode = async (event: Event) => {
  event.stopPropagation()
  event.preventDefault()
  if (isCopySuccess.value) return

  try {
    const content = props.children
    const success = await copyToClipboard(content)
    isCopySuccess.value = success

    setTimeout(() => {
      isCopySuccess.value = false
    }, 1500)

    notify(MERMAID_COPY, content)
  } catch (err) {
    console.error('Failed to copy code: ', err)
    notify(MERMAID_COPY, '')
  }
}

defineExpose({
  handleFullscreen,
})
</script>
