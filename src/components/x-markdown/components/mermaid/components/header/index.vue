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
      @change="handleRenderTypeChange"
    />
    <component v-if="renderedToolbar" :is="renderedToolbar" />
    <div v-else class="flex">
      <template v-if="renderType === MermaidRenderMap.Image">
        <template v-if="actions.enableDownload !== false">
          <div class="icon-box" @click="handleDownload">
            <icon name="download" svg />
          </div>
          <el-divider direction="vertical"></el-divider>
        </template>
        <div v-if="actions.enableZoom !== false" class="icon-box" @click="handleZoomIn">
          <icon name="zoom-in" svg />
        </div>
        <div v-if="actions.enableZoom !== false" class="icon-box" @click="handleZoomOut">
          <icon name="zoom-out" svg />
        </div>
        <div v-if="actions.enableZoom !== false" class="icon-box" @click="handleReset">
          <icon name="aim" />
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

<script setup lang="ts">
import type { MermaidProps } from '@/components/x-markdown/types/mermaid'
import { ComponentNameMap, MermaidRenderMap, RENDER_TYPE_KEY } from '@/components/x-markdown/types/enum'
import { clsx } from 'clsx'
import { copyToClipboard } from '@/utils/utils'
import useRender from '@/components/x-markdown/hooks/useRender'
import useComponentConfig from '@/components/x-markdown/hooks/useComponentConfig'

defineOptions({ name: 'MermaidHeader' })
const props = withDefaults(defineProps<MermaidProps>(), {
  actions: () => ({}),
})
const emits = defineEmits<{
  (e: 'copy', code: string): void
  (e: 'render-type-change', value: MermaidRenderMap): void
  (e: 'zoomIn'): void
  (e: 'zoomOut'): void
  (e: 'reset'): void
  (e: 'zoomOut'): void
  (e: 'download'): void
  (e: 'copy'): void
}>()

const renderType = inject<Ref<MermaidRenderMap>>(RENDER_TYPE_KEY, ref(MermaidRenderMap.Image))

const contextConfig = useComponentConfig(ComponentNameMap.Mermaid)
const { renderedControl, renderedToolbar } = useRender(ComponentNameMap.Mermaid, props)

const isCopySuccess = ref<boolean>(false)

const headerCls = computed(() =>
  clsx('x-markdown-mermaid-header', contextConfig.classNames?.header, props.classNames?.header)
)
const headerStyle = computed(() => ({
  ...contextConfig.styles?.header,
  ...props.styles?.header,
}))

const handleReset = () => emits('reset')
const handleDownload = () => emits('download')
const handleZoomIn = () => emits('zoomIn')
const handleZoomOut = () => emits('zoomOut')
const handleRenderTypeChange = (value: MermaidRenderMap) => emits('render-type-change', value)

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

    emits('copy', content)
  } catch (err) {
    console.error('Failed to copy code: ', err)
    emits('copy', '')
  }
}
</script>
