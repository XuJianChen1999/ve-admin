import { type UploadFile as ElUploadFile } from 'element-plus'

export type UploadFileTagType = 'button' | 'card'

export type UploadFile = ElUploadFile & File

export interface UploadProps {
  api?: Function // 上传接口
  disabled?: boolean // 是否禁用
  autoUpload?: boolean // 是否自动上传
  showFileList?: boolean // 是否显示文件列表
  multiple?: boolean // 是否支持多文件上传
  svg?: boolean // 是否使用 svg 图标
  drag?: boolean // 是否支持拖拽上传
  action?: string // 上传地址
  accept?: string // 接受的文件类型
  name?: string // 上传文件的字段名
  title?: string // 上传按钮的文字
  iconName?: string // 上传按钮的图标
  width?: string // 上传按钮的宽度
  height?: string // 上传按钮的高度
  borderRadius?: string // 上传按钮的圆角
  iconSize?: number // 上传按钮的图标大小
  limit?: number // 上传文件数量限制
  maxSize?: number // 最大文件大小
  data?: Record<string, any> | Function // 上传时额外携带的数据
  customStyle?: Record<string, any> // 自定义上传的样式
}

export interface UploadImageProps extends UploadProps {
  round?: boolean // 是否使用圆角
  previewText?: string // 预览图片的文字
  previewIcon?: string // 预览图片的图标
  deleteText?: string // 删除图片的文字
  deleteIcon?: string // 删除图片的图标
}

export interface UploadFileProps extends UploadProps {
  tag?: UploadFileTagType // 接受的文件类型
}

export const DefaultUploadProps: UploadProps = {
  disabled: false,
  autoUpload: false,
  showFileList: true,
  multiple: false,
  svg: true,
  drag: false,
  action: '',
  name: 'file',
  title: '',
  iconName: 'cloud-upload',
  width: '150px',
  height: '150px',
  iconSize: 50,
  borderRadius: 'var(--el-border-radius-base)',
  limit: 3,
  maxSize: 10,
} as const

export interface UploadEmits {
  (e: 'change', file: UploadFile): void
  (e: 'error'): void
  (e: 'success', file: UploadFile[]): void
  (e: 'exceed'): void
  (e: 'preview', file: UploadFile[]): void
  (e: 'remove', file: UploadFile[]): void
  (e: 'upload', file: UploadFile[]): void
  (e: 'before-upload', file: UploadFile): void
}
