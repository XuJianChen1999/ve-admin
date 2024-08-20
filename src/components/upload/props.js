import { ICON_TYPE } from '@/const'

export const uploadProps = {
  height: {
    type: [Number, String],
    default: 148,
  },
  width: {
    type: [Number, String],
    default: 148,
  },
  title: {
    type: String,
    default: '点击上传',
  },
  iconName: {
    type: String,
    default: 'Plus',
  },
  iconType: {
    type: String,
    default: ICON_TYPE.EL_ICON,
    validator: (value) => [ICON_TYPE.EL_ICON, ICON_TYPE.SVG].includes(value),
  },
  iconSize: {
    type: [Number, String],
    default: 18,
  },
  action: {
    type: String,
    default: '',
  },
  customStyle: {
    type: Object,
    default: () => {},
  },
  name: {
    type: String,
    default: 'name',
  },
  data: {
    type: Object,
    default: () => {},
  },
  accept: {
    type: String,
    default: 'image/gif, image/jpeg, image/png',
  },
  // 最大文件大小 默认10MB
  maxSize: {
    type: Number,
    default: 10,
  },
  limit: {
    type: Number,
    default: 3,
  },
  autoUpload: {
    type: Boolean,
    default: true,
  },
  showFileList: {
    type: Boolean,
    default: true,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  drag: {
    type: Boolean,
    default: false,
  },
  multiple: {
    type: Boolean,
    default: true,
  },
  round: {
    type: Boolean,
    default: false,
  },
}
