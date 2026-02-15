<template>
  <div class="signature-container">
    <canvas
      ref="canvasRef"
      class="signature-canvas"
      @mousedown="startDrawing"
      @mousemove="draw"
      @mouseup="stopDrawing"
      @mouseleave="stopDrawing"
      @touchstart.prevent="startDrawing"
      @touchmove.prevent="draw"
      @touchend.prevent="stopDrawing"
    ></canvas>

    <div v-if="showAction" class="signature-controls flex">
      <el-text v-if="showStep">步数: {{ historyStack.length - 1 }}</el-text>
      <el-button-group>
        <el-button @click="undo" :disabled="historyStack.length <= 1">撤回</el-button>
        <el-button @click="clear">清空</el-button>
        <el-button type="primary" @click="saveImage">保存图片</el-button>
      </el-button-group>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { addUnit } from '@/utils/style'

const props = withDefaults(
  defineProps<{
    width?: number
    height?: number
    lineWidth?: number
    lineColor?: string
    background?: string
    filename?: string
    showStep?: boolean
    showAction?: boolean
  }>(),
  {
    lineWidth: 3,
    lineColor: '#000',
    background: '#f9f9f9',
    filename: `signature-${Date.now()}.png`,
    showStep: true,
    showAction: true,
  }
)
const emit = defineEmits(['save'])

const canvasRef = useTemplateRef<HTMLCanvasElement | null>('canvasRef')

const ctx = ref<CanvasRenderingContext2D | null>(null)
const isDrawing = ref<boolean>(false)
const historyStack = ref<ImageData[]>([])

onMounted(() => initCanvas())

const initCanvas = () => {
  const canvas = canvasRef.value
  if (!canvas) return

  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context) return

  const rect = canvas.parentElement?.getBoundingClientRect()
  const dpr = window.devicePixelRatio || 1

  const { width, height, lineWidth, lineColor } = props
  canvas.width = (width || rect?.width || 400) * dpr
  canvas.height = (height || 200) * dpr
  canvas.style.width = addUnit(canvas.width / dpr)
  canvas.style.height = addUnit(canvas.height / dpr)

  context.scale(dpr, dpr)
  context.lineCap = 'round'
  context.lineJoin = 'round'
  context.lineWidth = lineWidth
  context.strokeStyle = lineColor
  ctx.value = context

  // 保存初始空白状态
  saveHistory()
}

// 获取鼠标或触摸点的坐标
const getPoint = (e: MouseEvent | TouchEvent) => {
  const canvas = canvasRef.value!
  const rect = canvas.getBoundingClientRect()
  let clientX, clientY

  if (window.TouchEvent && e instanceof TouchEvent) {
    clientX = e.touches[0]?.clientX ?? 0
    clientY = e.touches[0]?.clientY ?? 0
  } else {
    clientX = (e as MouseEvent).clientX
    clientY = (e as MouseEvent).clientY
  }

  return {
    x: clientX - rect.left,
    y: clientY - rect.top,
  }
}

const startDrawing = (e: MouseEvent | TouchEvent) => {
  isDrawing.value = true
  const { x, y } = getPoint(e)
  ctx.value?.beginPath()
  ctx.value?.moveTo(x, y)
}

const draw = (e: MouseEvent | TouchEvent) => {
  if (!isDrawing.value || !ctx.value) return
  const { x, y } = getPoint(e)
  ctx.value.lineTo(x, y)
  ctx.value.stroke()
}

const stopDrawing = () => {
  if (isDrawing.value) {
    isDrawing.value = false
    ctx.value?.closePath()
    saveHistory() // 笔画结束，保存当前状态
  }
}

// 保存当前快照
const saveHistory = () => {
  if (!ctx.value || !canvasRef.value) return

  const canvas = canvasRef.value
  const imgData = ctx.value.getImageData(0, 0, canvas.width, canvas.height)
  historyStack.value.push(imgData)

  // 限制撤回步数，防止内存占用过大（例如最多保留 20 步）
  if (historyStack.value.length > 21) {
    historyStack.value.shift()
  }
}

// 撤回
const undo = () => {
  if (historyStack.value.length <= 1) return

  historyStack.value.pop() // 移除当前状态
  const lastState = historyStack.value[historyStack.value.length - 1]

  if (ctx.value && lastState) {
    ctx.value.putImageData(lastState, 0, 0)
  }
}

// 清空
const clear = () => {
  if (!ctx.value || !canvasRef.value) return
  const canvas = canvasRef.value
  ctx.value.clearRect(0, 0, canvas.width, canvas.height)
  historyStack.value = []
  saveHistory() // 重新存入空白状态
}

// 保存图片
const saveImage = () => {
  if (!canvasRef.value) return

  if (historyStack.value.length <= 1) {
    ElMessage.warning('请先签名后再保存')
    return
  }

  const dataURL = canvasRef.value.toDataURL('image/png')
  const link = document.createElement('a')
  link.download = `${props.filename}.png`
  link.href = dataURL
  link.click()

  emit('save', dataURL)
}

defineExpose({
  undo,
  clear,
  saveImage,
})
</script>

<style scoped lang="scss">
.signature {
  &-container {
    border: 1px dashed var(--el-border-color);
    border-radius: var(--el-border-radius-base);
    background-color: v-bind('props.background');
    touch-action: none;
  }
  &-canvas {
    display: block;
    cursor: crosshair;
    width: 100%;
    height: auto;
  }
  &-controls {
    padding: 10px;
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    border-top: 1px solid #eee;
  }
}

html.dark {
  .signature {
    &-container {
      background-color: var(--app-bg-white);
    }
  }
}
</style>
