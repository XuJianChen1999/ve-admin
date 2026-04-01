<!--
 * @Author: Xujianchen
 * @Date: 2025-12-30 09:51:49
 * @LastEditTime: 2026-04-01 21:24:07
 * @LastEditors: Xujianchen
 * @Description: 图表组件
-->
<template>
  <div ref="containerRef" class="mermaid" :key="id">
    <slot name="toolbar">
      <transition name="toolbar" appear>
        <div class="mermaid-toolbar__wrapper">
          <mermaid-toolbar
            :toolbar-config="toolbarConfig"
            :is-source-code-mode="showSourceCode"
            :source-code="content"
            @zoom-in="handleZoomIn"
            @zoom-out="handleZoomOut"
            @reset="handleReset"
            @fullscreen="handleFullscreen"
            @toggle-code="handleToggleCode"
            @copy-code="handleCopyCode"
            @download="handleDownload"
          />
        </div>
      </transition>
    </slot>
    <transition name="content" mode="out-in" @after-enter="onContentTransitionEnter">
      <pre v-if="showSourceCode" key="source" class="mermaid-source-code">{{ content }}</pre>
      <div v-else class="mermaid-content" v-html="svg" @wheel="handleWheel" />
    </transition>
  </div>
</template>

<script setup lang="ts">
import type {
  MermaidProps,
  MermaidExposed,
  MermaidToolbarEmits,
} from '@/components/markdown/types/mermaid'
import { useDebounceFn } from '@vueuse/core'
import { copyToClipboard, downloadSvgAsPng } from '@/utils/utils'
import { useMermaid } from '@/components/markdown/hooks/useMermaid'
import { useMermaidZoom } from '@/components/markdown/hooks/useMermaidZoom'
import MermaidToolbar from './components/toolbar.vue'

const props = withDefaults(defineProps<MermaidProps>(), {
  toolbarConfig: () => ({}),
  mermaidConfig: () => ({}),
  enableMouseZoom: false,
})
const emits = defineEmits<MermaidToolbarEmits>()

const svg = ref<string>('')
const showSourceCode = ref<boolean>(false)

const mermaidContent = computed(() => props.content || '')
const mermaidOptions = computed(() => {
  const p = props
  return {
    id: p?.id || 'mermaid-default',
    theme:
      (p.theme as 'default' | 'base' | 'dark' | 'forest' | 'neutral' | 'null' | undefined) ||
      'default',
  }
})

const containerRef = useTemplateRef<HTMLElement | null>('containerRef')
const mermaidResult = useMermaid(mermaidContent, mermaidOptions)
const zoomControls = useMermaidZoom({
  container: containerRef,
  scaleStep: 0.2,
  minScale: 0.1,
  maxScale: 5,
})

watch(
  () => mermaidResult.data.value,
  (newSvg) => {
    if (newSvg) {
      svg.value = newSvg
      debouncedInitialize()
    }
  }
)

const handleWheel = (event: WheelEvent) => {
  if (!props.enableMouseZoom) return

  event.preventDefault()
  if (event.deltaY > 0) {
    handleZoomOut()
  } else {
    handleZoomIn()
  }
}

const handleZoomIn = () => {
  if (!showSourceCode.value) {
    zoomControls?.zoomIn()
    emits('zoom-in')
  }
}

const handleZoomOut = () => {
  if (!showSourceCode.value) {
    zoomControls?.zoomOut()
    emits('zoom-out')
  }
}

const handleReset = () => {
  if (!showSourceCode.value) {
    zoomControls?.reset()
    emits('reset')
  }
}

const handleFullscreen = () => {
  if (!showSourceCode.value) {
    zoomControls?.fullscreen()
    zoomControls?.reset()
    emits('fullscreen')
  }
}

const handleToggleCode = () => {
  showSourceCode.value = !showSourceCode.value
  emits('toggle-code')
}

const handleCopyCode = async () => {
  const content = props.content
  if (!content) {
    return
  }
  copyToClipboard(content)
}

const handleDownload = () => {
  downloadSvgAsPng(svg.value)
}

// 处理图表内容过渡完成事件
const onContentTransitionEnter = () => {
  // 只在图表模式下初始化缩放功能
  if (!showSourceCode.value) {
    nextTick(() => {
      if (containerRef.value) {
        zoomControls.initialize()
      }
    })
  }
}

const debouncedInitialize = useDebounceFn(onContentTransitionEnter, 500)

defineExpose<MermaidExposed>({
  handleZoomIn,
  handleZoomOut,
  handleReset,
  handleFullscreen,
  handleToggleCode,
  handleCopyCode,
  handleDownload,
  mermaidRender: mermaidResult.throttledRender,
})
</script>

<style lang="scss">
.mermaid {
  position: relative;
  height: 100%;
  min-width: 200px;
  min-height: 200px;
  background-color: #fafafa;
  border-radius: var(--el-border-radius-base);
  overflow: hidden;
  display: flex;
  flex-direction: column;

  &-toolbar__wrapper {
    position: relative;
    z-index: 10;
    flex-shrink: 0;
    background-color: var(--el-fill-color-blank);
    border-radius: var(--el-border-radius-base) var(--el-border-radius-base) 0 0;
  }

  &-content {
    position: relative;
    z-index: 1;
    flex: 1;
    min-width: 200px;
    min-height: 200px;
    cursor: grab;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    overflow: hidden;

    &:active {
      cursor: grabbing;
    }

    svg {
      /* SVG 的变换原点 */
      transform-origin: center center;
      position: relative;
      max-width: 100%;
      max-height: 100%;
      user-select: none;
    }

    /* 渲染状态时的加载效果 */
    &.rendering {
      svg {
        opacity: 0.8;
        pointer-events: none;
      }
    }
  }

  /* 全屏 */
  &:fullscreen {
    .mermaid-content {
      max-height: 100vh;
      justify-content: center;
    }
  }

  &.dragging {
    .mermaid-content {
      cursor: grabbing;
    }
  }
  &.zoom-limit {
    .mermaid-content {
      transform-origin: center center;
    }
  }

  &-source-code {
    position: relative;
    z-index: 1;
    flex: 1;
    margin: 0;
    padding: 16px;
    min-height: 200px;
    min-width: 200px;
    width: 100%;
    border-radius: 4px;
    font-family: 'Courier New', monospace;
    font-size: 14px;
    line-height: 1.5;
    color: #333;
    overflow: auto;
    white-space: pre-wrap;
    word-wrap: break-word;
    box-sizing: border-box;
  }
}

/* 内容切换过渡 - 减少闪烁，优化为淡入淡出 */
.content-enter-active {
  transition: opacity 0.2s ease-out;
}

.content-leave-active {
  transition: opacity 0.15s ease-in;
}

.content-enter-from {
  opacity: 0;
}

.content-leave-to {
  opacity: 0;
}

/* 工具栏过渡 */
.toolbar-enter-active,
.toolbar-leave-active {
  transition: all 0.3s ease;
}

.toolbar-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.toolbar-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
