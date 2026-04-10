<template>
  <div
    class="x-markdown-debug-panel"
    :style="{ left: position.x + 'px', top: position.y + 'px', cursor: cursorStyle }"
    @mousedown="handleMouseDown"
  >
    <div class="x-markdown-debug-row">
      <span class="x-markdown-debug-label">FPS</span>
      <span class="x-markdown-debug-value" :style="{ color: getFpsColor(fps) }">
        {{ fps }}
      </span>
    </div>
    <div class="x-markdown-debug-row">
      <span class="x-markdown-debug-label">Memory</span>
      <span class="x-markdown-debug-value">{{ formatMemory(memory) }}</span>
    </div>
    <div class="x-markdown-debug-actions">
      <button
        type="button"
        :class="['x-markdown-debug-action x-markdown-debug-record-btn', { recording: isRecording }]"
        @click="toggleRecording"
      >
        {{ isRecording ? '⏹ Stop' : '⏺ Record' }}
      </button>
      <button
        v-if="records.length > 0 && !isRecording"
        type="button"
        class="x-markdown-debug-action"
        @click="showModal = true"
      >
        📊 View
      </button>
    </div>
  </div>

  <Teleport to="body">
    <div
      v-if="showModal && records.length > 0"
      class="x-markdown-debug-modal-overlay"
      @click="showModal = false"
    >
      <div class="x-markdown-debug-modal" @click.stop>
        <div class="x-markdown-debug-modal-header">
          <span style="color: #fff; font-size: 18px; font-weight: 600">
            Performance Recording
          </span>
          <button type="button" class="x-markdown-debug-close-btn" @click="showModal = false">
            ✕
          </button>
        </div>

        <div v-if="chartData" class="x-markdown-debug-modal-content">
          <div class="x-markdown-debug-stats-summary">
            <div class="x-markdown-debug-stat-item">
              <div class="x-markdown-debug-stat-label">Duration</div>
              <div class="x-markdown-debug-stat-value">
                {{ (chartData.duration / 1000).toFixed(2) }}s
              </div>
            </div>
            <div class="x-markdown-debug-stat-item">
              <div class="x-markdown-debug-stat-label">FPS Avg</div>
              <div
                class="x-markdown-debug-stat-value"
                :style="{ color: getFpsColor(chartData.avgFps) }"
              >
                {{ chartData.avgFps.toFixed(1) }}
              </div>
            </div>
            <div class="x-markdown-debug-stat-item">
              <div class="x-markdown-debug-stat-label">FPS Range</div>
              <div class="x-markdown-debug-stat-value">
                {{ chartData.minFps }} - {{ chartData.maxFpsValue }}
              </div>
            </div>
            <div class="x-markdown-debug-stat-item">
              <div class="x-markdown-debug-stat-label">Memory Avg</div>
              <div class="x-markdown-debug-stat-value">{{ formatMemory(chartData.avgMemory) }}</div>
            </div>
          </div>

          <svg
            :width="chartData.WIDTH"
            :height="chartData.HEIGHT"
            class="x-markdown-debug-chart-full"
            role="img"
            aria-label="Performance chart showing FPS and memory usage over time"
          >
            <title>Performance Chart</title>
            <g v-for="ratio in [0, 0.25, 0.5, 0.75, 1]" :key="ratio">
              <line
                :x1="chartData.PADDING"
                :y1="chartData.PADDING + chartData.chartHeight * ratio"
                :x2="chartData.WIDTH - chartData.PADDING"
                :y2="chartData.PADDING + chartData.chartHeight * ratio"
                stroke="rgba(255,255,255,0.1)"
                stroke-width="1"
              />
              <line
                :x1="chartData.PADDING + chartData.chartWidth * ratio"
                :y1="chartData.PADDING"
                :x2="chartData.PADDING + chartData.chartWidth * ratio"
                :y2="chartData.HEIGHT - chartData.PADDING"
                stroke="rgba(255,255,255,0.1)"
                stroke-width="1"
              />
            </g>

            <polyline
              :points="chartData.createPoints('fps', chartData.maxFps)"
              fill="none"
              :stroke="CONSTANTS.COLORS.GOOD"
              stroke-width="2"
              class="fps-line"
            />
            <polyline
              :points="chartData.createPoints('memory', chartData.maxMemory)"
              fill="none"
              stroke="#1890ff"
              stroke-width="2"
              class="memory-line"
            />

            <text
              :x="chartData.PADDING - 10"
              :y="chartData.PADDING"
              :fill="CONSTANTS.COLORS.GOOD"
              font-size="12"
              text-anchor="end"
            >
              {{ chartData.maxFps.toFixed(0) }}
            </text>
            <text
              :x="chartData.PADDING - 10"
              :y="chartData.HEIGHT - chartData.PADDING"
              :fill="CONSTANTS.COLORS.GOOD"
              font-size="12"
              text-anchor="end"
            >
              0
            </text>
            <text
              :x="chartData.PADDING - 10"
              :y="chartData.PADDING - 15"
              :fill="CONSTANTS.COLORS.GOOD"
              font-size="14"
              font-weight="bold"
              text-anchor="end"
            >
              FPS
            </text>

            <text
              :x="chartData.WIDTH - chartData.PADDING + 10"
              :y="chartData.PADDING + 20"
              fill="#1890ff"
              font-size="12"
              text-anchor="start"
            >
              {{ formatMemory(chartData.maxMemory) }}
            </text>
            <text
              :x="chartData.WIDTH - chartData.PADDING + 10"
              :y="chartData.HEIGHT - chartData.PADDING"
              fill="#1890ff"
              font-size="12"
              text-anchor="start"
            >
              {{ formatMemory(0) }}
            </text>
            <text
              :x="chartData.WIDTH - chartData.PADDING + 10"
              :y="chartData.PADDING + 5"
              fill="#1890ff"
              font-size="14"
              font-weight="bold"
              text-anchor="start"
            >
              Memory
            </text>

            <text
              :x="chartData.PADDING"
              :y="chartData.HEIGHT - chartData.PADDING + 20"
              fill="rgba(255,255,255,0.6)"
              font-size="12"
              text-anchor="middle"
            >
              0s
            </text>
            <text
              :x="chartData.WIDTH - chartData.PADDING"
              :y="chartData.HEIGHT - chartData.PADDING + 20"
              fill="rgba(255,255,255,0.6)"
              font-size="12"
              text-anchor="middle"
            >
              {{ (chartData.duration / 1000).toFixed(1) }}s
            </text>
          </svg>

          <div class="x-markdown-debug-legend">
            <div class="x-markdown-debug-legend-item">
              <span
                class="x-markdown-debug-legend-color"
                :style="{ backgroundColor: CONSTANTS.COLORS.GOOD }"
              />
              <span>FPS</span>
            </div>
            <div class="x-markdown-debug-legend-item">
              <span class="x-markdown-debug-legend-color" style="background-color: #1890ff" />
              <span>Memory</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
interface PerformanceSnapshot {
  timestamp: number
  fps: number
  memory: number
}

interface Position {
  x: number
  y: number
}

interface DragState {
  isDragging: boolean
  startX: number
  startY: number
  initialX: number
  initialY: number
}

const CONSTANTS = {
  FPS_THRESHOLD: { GOOD: 55, WARNING: 40 },
  COLORS: { GOOD: '#52c41a', WARNING: '#faad14', DANGER: '#ff4d4f' },
  CHART: { WIDTH: 750, HEIGHT: 400, PADDING: 80 },
} as const

const getInitialPosition = (): Position => {
  if (typeof window === 'undefined') {
    return { x: 12, y: 12 }
  }
  return {
    x: window.innerWidth - 220,
    y: window.innerHeight / 2 - 100,
  }
}

const fps = ref(0)
const memory = ref(0)
const isRecording = ref(false)
const showModal = ref(false)
const records = ref<PerformanceSnapshot[]>([])
const position = ref<Position>(getInitialPosition())

const recordingRef = ref<PerformanceSnapshot[]>([])
const frameTimesRef = ref<number[]>([])
const lastTimeRef = ref(0)
const frameCountRef = ref(0)
const animationRef = ref<number | undefined>(undefined)
const dragRef = ref<DragState>({
  isDragging: false,
  startX: 0,
  startY: 0,
  initialX: 0,
  initialY: 0,
})

const getMemoryUsage = (): number => {
  const perf = performance as Performance & { memory?: { usedJSHeapSize: number } }
  return perf.memory ? Math.round(perf.memory.usedJSHeapSize / 1024 / 1024) : 0
}

const formatMemory = (mb: number): string => {
  if (mb < 1) return `${Math.round(mb * 1024)} KB`
  if (mb >= 1024) return `${(mb / 1024).toFixed(2)} GB`
  return `${mb.toFixed(2)} MB`
}

const getFpsColor = (value: number): string => {
  if (value >= CONSTANTS.FPS_THRESHOLD.GOOD) return CONSTANTS.COLORS.GOOD
  if (value >= CONSTANTS.FPS_THRESHOLD.WARNING) return CONSTANTS.COLORS.WARNING
  return CONSTANTS.COLORS.DANGER
}

const toggleRecording = () => {
  if (isRecording.value) {
    isRecording.value = false
    records.value = [...recordingRef.value]
    showModal.value = true
  } else {
    recordingRef.value = []
    isRecording.value = true
  }
}

const handleMouseDown = (e: MouseEvent) => {
  const target = e.target as HTMLElement
  if (target.closest('.x-markdown-debug-action')) return

  dragRef.value = {
    isDragging: true,
    startX: e.clientX,
    startY: e.clientY,
    initialX: position.value.x,
    initialY: position.value.y,
  }
}

const handleMouseMove = (e: MouseEvent) => {
  if (!dragRef.value.isDragging) return
  const dx = e.clientX - dragRef.value.startX
  const dy = e.clientY - dragRef.value.startY
  position.value = { x: dragRef.value.initialX + dx, y: dragRef.value.initialY + dy }
}

const handleMouseUp = () => {
  dragRef.value.isDragging = false
}

let update: () => void

onMounted(() => {
  if (typeof window === 'undefined') return

  lastTimeRef.value = performance.now()

  update = () => {
    const now = performance.now()
    const delta = now - lastTimeRef.value

    frameTimesRef.value.push(delta)
    if (frameTimesRef.value.length > 60) frameTimesRef.value.shift()

    frameCountRef.value++
    if (delta >= 1000) {
      const currentFps = Math.round((frameCountRef.value * 1000) / delta)
      const currentMemory = getMemoryUsage()

      fps.value = currentFps
      memory.value = currentMemory

      if (isRecording.value) {
        recordingRef.value.push({
          timestamp: Date.now(),
          fps: currentFps,
          memory: currentMemory,
        })
      }

      frameCountRef.value = 0
      lastTimeRef.value = now
    }

    animationRef.value = requestAnimationFrame(update)
  }

  animationRef.value = requestAnimationFrame(update)

  document.addEventListener('mousemove', handleMouseMove)
  document.addEventListener('mouseup', handleMouseUp)
})

onUnmounted(() => {
  if (animationRef.value !== undefined) {
    cancelAnimationFrame(animationRef.value)
  }
  document.removeEventListener('mousemove', handleMouseMove)
  document.removeEventListener('mouseup', handleMouseUp)
})

const cursorStyle = computed(() => (dragRef.value.isDragging ? 'grabbing' : 'grab'))

// PerformanceChart computed properties
const chartData = computed(() => {
  if (!records.value.length) return null

  const { WIDTH, HEIGHT, PADDING } = CONSTANTS.CHART
  const chartWidth = WIDTH - PADDING * 2
  const chartHeight = HEIGHT - PADDING * 2

  const startTime = records.value[0]?.timestamp ?? 0
  const endTime = records.value[records.value.length - 1]?.timestamp ?? 0
  const duration = endTime - startTime || 1

  const maxFps = Math.max(...records.value.map((r) => r.fps), 60)
  const maxMemory = Math.max(...records.value.map((r) => r.memory), 0) * 1.1

  const avgFps =
    records.value.length > 0
      ? records.value.reduce((sum, r) => sum + r.fps, 0) / records.value.length
      : 0
  const avgMemory =
    records.value.length > 0
      ? records.value.reduce((sum, r) => sum + r.memory, 0) / records.value.length
      : 0
  const minFps = records.value.length > 0 ? Math.min(...records.value.map((r) => r.fps)) : 0
  const maxFpsValue = records.value.length > 0 ? Math.max(...records.value.map((r) => r.fps)) : 0

  const createPoints = (key: 'fps' | 'memory', max: number) =>
    records.value
      .map((r) => {
        const x = PADDING + ((r.timestamp - startTime) / duration) * chartWidth
        const y = PADDING + chartHeight - (r[key] / max) * chartHeight
        return `${x},${y}`
      })
      .join(' ')

  return {
    WIDTH,
    HEIGHT,
    PADDING,
    chartWidth,
    chartHeight,
    duration,
    maxFps,
    maxMemory,
    avgFps,
    avgMemory,
    minFps,
    maxFpsValue,
    createPoints,
  }
})
</script>

<style scoped>
@import '@/components/x-markdown/styles/debug-panel.scss';
</style>
