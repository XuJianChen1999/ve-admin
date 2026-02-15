<template>
<<<<<<< HEAD
  <div :class="['qrcode', { 'is-border': isBorder }]" :style="wrapStyle">
=======
  <div :class="['qrcode', { 'is-border': isBorder }]">
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
    <canvas ref="canvasRef" @click="downloadQR" style="cursor: pointer"></canvas>
  </div>
</template>

<script setup lang="ts">
<<<<<<< HEAD
import type { CSSProperties } from 'vue'
import QRCode from 'qrcode'
import logoImg from '@/assets/svg/vite.svg'
=======
import QRCode from 'qrcode'
import loginImg from '@/assets/images/login-cover.png'
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425

const modelValue = defineModel<string>({ default: 'sdsafsadfawdas' })
const props = withDefaults(
  defineProps<{
    size?: number // 二维码尺寸
    margin?: number // 二维码间距
    logoSrc?: string // logo地址
    logoSize?: number // logo尺寸
    logoPadding?: number // logo间距
    logoBorderRadius?: number // logo圆角
    correctLevel?: number // 纠错等级
    darkColor?: string // 二维码颜色
    lightColor?: string // 二维码背景颜色
    clickDownload?: boolean // 是否点击下载
    isBorder?: boolean // 是否添加边框
<<<<<<< HEAD
    wrapStyle?: CSSProperties // 二维码包裹容器样式
=======
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
  }>(),
  {
    size: 128,
    margin: 0,
    logoSize: 30,
    logoPadding: 4,
    logoBorderRadius: 0,
<<<<<<< HEAD
    logoSrc: logoImg,
=======
    logoSrc: loginImg,
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
    darkColor: '#000000',
    lightColor: '#ffffff',
    correctLevel: 2,
    clickDownload: false,
    isBorder: true,
<<<<<<< HEAD
    wrapStyle: () => ({}),
=======
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
  }
)

const canvasRef = useTemplateRef<HTMLCanvasElement | null>('canvasRef')

const initQRcode = async () => {
  if (!canvasRef.value) return

  try {
    const { size, darkColor, lightColor, margin } = props
<<<<<<< HEAD

=======
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
    await nextTick()
    await QRCode.toCanvas(canvasRef.value, modelValue.value, {
      width: size,
      margin,
      color: {
        dark: darkColor,
        light: lightColor,
      },
    })

    if (props.logoSrc) {
      await drawLogo(canvasRef.value)
    }
  } catch (err) {
    console.error('二维码渲染失败:', err)
  }
}

const drawLogo = (canvas: HTMLCanvasElement) => {
  return new Promise<void>((resolve) => {
    const ctx = canvas.getContext('2d')
    if (!ctx) return resolve()

    const img = new Image()
    const { logoSrc, logoSize, logoPadding, lightColor, logoBorderRadius } = props

    img.src = logoSrc
    img.setAttribute('crossOrigin', 'anonymous')
    img.onload = () => {
      // 库生成的canvas宽度可能因为 margin 略大于或等于props.size
      const canvasW = canvas.width
      const canvasH = canvas.height
      // 确保没有半像素
      const centerX = Math.round(canvasW / 2)
      const centerY = Math.round(canvasH / 2)
      // logo背景块的尺寸
      const bgSize = logoSize + logoPadding * 2
      // 起始坐标 (中心点 - 尺寸的一半)
      const bgPos = {
        x: centerX - Math.round(bgSize / 2),
        y: centerY - Math.round(bgSize / 2),
      }
      const logoPos = {
        x: centerX - Math.round(logoSize / 2),
        y: centerY - Math.round(logoSize / 2),
      }

      ctx.save()
      ctx.fillStyle = lightColor
      if (ctx.roundRect) {
        ctx.beginPath()
        ctx.roundRect(bgPos.x, bgPos.y, bgSize, bgSize, logoBorderRadius)
        ctx.fill()
      } else {
        ctx.fillRect(bgPos.x, bgPos.y, bgSize, bgSize)
      }

      ctx.drawImage(img, logoPos.x, logoPos.y, logoSize, logoSize)
      ctx.restore()
      resolve()
    }

    img.onerror = () => resolve()
  })
}

const downloadQR = () => {
  if (!canvasRef.value || !props.clickDownload) return

  const url = canvasRef.value.toDataURL('image/png')
  const link = document.createElement('a')
  link.href = url
  link.download = `qrcode_${Date.now()}.png`
  link.click()
}

watch(() => [modelValue.value, props.darkColor, props.logoSrc], initQRcode)

onMounted(initQRcode)
</script>

<style scoped lang="scss">
.qrcode {
  width: fit-content;
  border-radius: var(--el-border-radius-base);
  padding: 8px;
  &.is-border {
    border: 1px solid var(--el-border-color);
  }
}
</style>
