import type {
  UseMermaidZoomOptions,
  MermaidZoomControls,
} from '@/components/markdown/types/mermaid'

const useMermaidZoom = (options: UseMermaidZoomOptions): MermaidZoomControls => {
  const { container } = options
  const scale = ref<number>(1)
  const posX = ref<number>(0)
  const posY = ref<number>(0)
  const isDragging = ref<boolean>(false)
  let removeEvents: (() => void) | null = null

  // 获取SVG元素
  const getSvg = (): HTMLElement | null => {
    return container.value?.querySelector('.mermaid-content svg') as HTMLElement
  }

  // 更新缩放变换
  const updateTransform = (svg: HTMLElement) => {
    svg.style.transformOrigin = 'center center'
    svg.style.transform = `translate(${posX.value}px, ${posY.value}px) scale(${scale.value})`
  }

  // 重置
  const resetState = () => {
    scale.value = 1
    posX.value = 0
    posY.value = 0
    isDragging.value = false
  }

  // 处理拖拽
  const handleDrag = (el: HTMLElement) => {
    let startX = 0
    let startY = 0

    const onStart = (clientX: number, clientY: number) => {
      isDragging.value = true
      startX = clientX - posX.value
      startY = clientY - posY.value
      document.body.style.userSelect = 'none'
    }

    const onMove = (clientX: number, clientY: number) => {
      if (isDragging.value) {
        posX.value = clientX - startX
        posY.value = clientY - startY
        updateTransform(el)
      }
    }

    const onEnd = () => {
      isDragging.value = false
      document.body.style.userSelect = ''
    }

    // 鼠标事件
    const onMouseDown = (e: MouseEvent) => {
      if (e.button !== 0) return // ⭐️ 只响应鼠标左键
      e.preventDefault()
      onStart(e.clientX, e.clientY)
    }

    const onMouseMove = (e: MouseEvent) => onMove(e.clientX, e.clientY)

    // 触摸事件
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        onStart(e.touches[0]!.clientX, e.touches[0]!.clientY)
      }
    }

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        e.preventDefault()
        onMove(e.touches[0]!.clientX, e.touches[0]!.clientY)
      }
    }

    // 绑定事件
    el.addEventListener('mousedown', onMouseDown)
    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseup', onEnd)
    el.addEventListener('touchstart', onTouchStart, { passive: false })
    document.addEventListener('touchmove', onTouchMove, { passive: false })
    document.addEventListener('touchend', onEnd)

    return () => {
      el.removeEventListener('mousedown', onMouseDown)
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseup', onEnd)
      el.removeEventListener('touchstart', onTouchStart)
      document.removeEventListener('touchmove', onTouchMove)
      document.removeEventListener('touchend', onEnd)
      document.body.style.userSelect = ''
    }
  }

  // 缩放功能
  const zoomIn = () => {
    const svg = getSvg()
    if (svg) {
      scale.value = Math.min(scale.value + 0.2, 10)
      updateTransform(svg)
    }
  }

  const zoomOut = () => {
    const svg = getSvg()
    if (svg) {
      scale.value = Math.max(scale.value - 0.2, 0.1)
      updateTransform(svg)
    }
  }

  const reset = () => {
    const svg = getSvg()
    if (svg) {
      resetState()
      updateTransform(svg)
    }
  }

  const fullscreen = () => {
    if (!container.value) return

    if (document.fullscreenElement) {
      document.exitFullscreen()
    } else {
      container.value.requestFullscreen?.()
    }
  }

  const initialize = () => {
    if (!container.value) return

    resetState()

    const svg = getSvg()
    if (svg) {
      removeEvents = handleDrag(svg)
      updateTransform(svg)
    }
  }

  const destroy = () => {
    removeEvents?.()
    removeEvents = null
    resetState()
  }

  watch(
    () => container.value,
    () => {
      destroy()
      resetState()
    }
  )

  onMounted(destroy)

  return {
    zoomIn,
    zoomOut,
    reset,
    fullscreen,
    destroy,
    initialize,
  }
}

export default useMermaidZoom
