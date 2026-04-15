<template>
  <div
    :class="graphCls"
    :style="graphStyle"
    ref="containerRef"
    @mousedown="handleMouseDown"
    @mousemove="handleMouseMove"
    @mouseup="handleMouseUp"
    @mouseleave="handleMouseUp"
  />
</template>

<script setup lang="ts" name="MermaidContent">
import type { MermaidProps } from '@/components/x-markdown/types/mermaid'
import { MermaidRenderMap } from '@/components/x-markdown/types/enum'
import { clsx } from 'clsx'
import { useThrottleFn } from '@vueuse/core'
import { useComponentConfig } from '@/components/x-markdown/hooks/useComponentConfig'
import { ComponentNameMap, RENDER_TYPE_KEY } from '@/components/x-markdown/types/enum'
import mermaid from 'mermaid'

defineOptions({ name: 'MermaidContent' })
const props = withDefaults(defineProps<MermaidProps>(), {
  actions: () => ({}),
})

const contextConfig = useComponentConfig(ComponentNameMap.Mermaid)
const containerRef = ref<HTMLDivElement | null>(null)
const id = `mermaid-${Math.random().toString(36).slice(2)}-${props.children?.length || 0}`

let wheelHandler: ((e: WheelEvent) => void) | null = null
const scale = ref<number>(1)
const position = ref<{ x: number; y: number }>({ x: 0, y: 0 })
const isDragging = ref<boolean>(false)
const lastMousePos = ref<{ x: number; y: number }>({ x: 0, y: 0 })

const renderType = inject<Ref<MermaidRenderMap>>(RENDER_TYPE_KEY, ref(MermaidRenderMap.Image))

const graphCls = computed(() =>
  clsx(
    'x-markdown-mermaid-graph',
    contextConfig.classNames?.graph,
    renderType.value === MermaidRenderMap.Code && 'x-markdown-mermaid-graph-hidden',
    props.classNames?.graph
  )
)
const graphStyle = computed(() => ({
  height: '500px',
  ...contextConfig.styles?.graph,
  ...props.styles?.graph,
}))

// 渲染 mermaid
const renderMermaid = useThrottleFn(async () => {
  if (!props.children || !containerRef.value || renderType.value === MermaidRenderMap.Code) return

  try {
    const isValid = await mermaid.parse(props.children, { suppressErrors: true })
    if (!isValid) throw new Error('Invalid Mermaid syntax')

    const { svg } = await mermaid.render(id, props.children)
    containerRef.value.innerHTML = svg
    // FIXME: 修复流式输出时不完整内容的无效 viewBox
    const svgEl = containerRef.value.querySelector('svg')
    if (svgEl && svgEl.getAttribute('viewBox')?.includes('-Infinity')) {
      svgEl.setAttribute('viewBox', '0 0 800 450')
    }
  } catch (error) {
    console.warn('Mermaid', `Render failed: ${error}`)
  }
}, 100)

const setupWheelListener = () => {
  const container = containerRef.value
  if (!container || renderType.value !== MermaidRenderMap.Image) return

  const { enableZoom = true } = props.actions
  if (!enableZoom) return

  let lastTime = 0
  wheelHandler = (e: WheelEvent) => {
    e.preventDefault()
    e.stopPropagation()

    const now = Date.now()
    if (now - lastTime < 16) return
    lastTime = now

    const delta = e.deltaY > 0 ? -0.1 : 0.1
    scale.value = Math.max(0.5, Math.min(3, scale.value + delta))
  }

  container.addEventListener('wheel', wheelHandler, { passive: false })
}

const cleanupWheelListener = () => {
  const container = containerRef.value
  if (container && wheelHandler) {
    container.removeEventListener('wheel', wheelHandler)
    wheelHandler = null
  }
}

const handleMouseDown = (e: MouseEvent) => {
  if (renderType.value !== MermaidRenderMap.Image) return
  e.preventDefault()
  isDragging.value = true
  lastMousePos.value = { x: e.clientX, y: e.clientY }
}

const handleMouseMove = (e: MouseEvent) => {
  if (!isDragging.value || renderType.value !== MermaidRenderMap.Image) return
  e.preventDefault()

  const deltaX = e.clientX - lastMousePos.value.x
  const deltaY = e.clientY - lastMousePos.value.y

  position.value = {
    x: position.value.x + deltaX / scale.value,
    y: position.value.y + deltaY / scale.value,
  }
  lastMousePos.value = { x: e.clientX, y: e.clientY }
}

const handleMouseUp = () => {
  isDragging.value = false
}

watch([renderType, () => props.actions], () => {
  cleanupWheelListener()
  setupWheelListener()
})

watch([scale, position, renderType, isDragging], () => {
  if (containerRef.value && renderType.value === MermaidRenderMap.Image) {
    const svg = containerRef.value.querySelector('svg')
    if (svg) {
      svg.style.transform = `scale(${scale.value}) translate(${position.value.x}px, ${position.value.y}px)`
      svg.style.transformOrigin = 'center'
      svg.style.transition = isDragging.value ? 'none' : 'transform 0.1s ease-out'
      svg.style.cursor = isDragging.value ? 'grabbing' : 'grab'
    }
  }
})

watch(
  [() => props.children, renderType, () => props.config],
  async () => {
    if (renderType.value === MermaidRenderMap.Code && containerRef.value) {
      containerRef.value.innerHTML = ''
    } else {
      await nextTick()
      renderMermaid()
    }
  },
  { immediate: true }
)

const handleDownload = () => {
  const svgElement = containerRef.value?.querySelector('svg')
  if (!svgElement) return

  const svgString = new XMLSerializer().serializeToString(svgElement)
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const { width, height } = svgElement.getBoundingClientRect()
  const dpr = window.devicePixelRatio || 1

  canvas.width = width * dpr
  canvas.height = height * dpr
  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`
  ctx.scale(dpr, dpr)

  const img = new Image()
  img.onload = () => {
    ctx.drawImage(img, 0, 0, width, height)
    const link = document.createElement('a')
    link.download = `${Date.now()}.png`
    link.href = canvas.toDataURL('image/png', 1)
    link.click()
  }
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`
}

const handleZoomIn = () => {
  scale.value = Math.min(scale.value + 0.2, 3)
}

const handleZoomOut = () => {
  scale.value = Math.max(scale.value - 0.2, 0.5)
}

const handleReset = () => {
  scale.value = 1
  position.value = { x: 0, y: 0 }
}

onMounted(() => {
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'strict',
    theme: 'default',
    fontFamily: 'monospace',
    ...props.config,
  })
  renderMermaid()
  setupWheelListener()
})
onUnmounted(() => cleanupWheelListener())

defineExpose({
  contentEl: containerRef,
  scale,
  position,
  reset: handleReset,
  download: handleDownload,
  zoomIn: handleZoomIn,
  zoomOut: handleZoomOut,
  renderMermaid,
})
</script>
