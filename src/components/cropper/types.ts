import type { CropperCanvas, CropperImage, CropperSelection } from 'cropperjs'

export interface CropperProps {
  src: string // 图片地址
  title?: string // 预览窗标题
  canvasThemeColor?: string // cropper-canvas 主题颜色
  handleThemeColor?: string // cropper-handle 主题颜色
  shadeThemeColor?: string // cropper-shade 主题颜色
  aspectRatio?: number // 裁剪比例
  compress?: number // 压缩比例
  width?: number // cropper-handle 宽度
  height?: number // cropper-handle 高度
  x?: number // cropper-shade x 坐标
  y?: number // cropper-shade y 坐标
  initialCoverage?: number // 初始覆盖比例
  disabled?: boolean // 是否禁用
  background?: boolean // 是否显示背景
  rotatable?: boolean // 是否可旋转
  scalable?: boolean // 是否可缩放
  skewable?: boolean // 是否可倾斜
  translatable?: boolean // 是否可平移
  plain?: boolean // 是否为普通元素（无背景）
  movable?: boolean // 是否可移动
  resizable?: boolean // 是否可调整大小
  centered?: boolean // 是否居中显示
  covered?: boolean // 该元素是否覆盖其父元素
  hidden?: boolean // 是否隐藏 shade
}

export interface CropperExpose {
  cropperCanvas?: Ref<CropperCanvas | null>
  cropperImage?: Ref<CropperImage | null>
  cropperSelection?: Ref<CropperSelection | null>
  handleCropper: (eventName: string, arg?: number | number[]) => void
  getCropBlob: (callback: (blob: Blob | null) => void) => void
  getCropFile: (callback: (file: File | null) => void, fileName?: string, type?: string) => void
  getCropData: (callback: (data: string) => void, type?: string) => void
}

export interface CropperInitOptions {
  width?: number
  height?: number
}

export type CropperEventName = 'action' | 'actionStart' | 'actionMove' | 'actionEnd' | 'transform'
