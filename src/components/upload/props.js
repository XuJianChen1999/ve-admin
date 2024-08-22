import { ICON_TYPE } from '@/const'

const commonProps = {
  disabled: {
    type: Boolean,
    default: false,
  },
  autoUpload: {
    type: Boolean,
    default: false,
  },
  action: {
    type: String,
    default: '',
  },
  name: {
    type: String,
    default: 'name',
  },
  data: {
    type: Object,
    default: () => {},
  },
  showFileList: {
    type: Boolean,
    default: true,
  },
  limit: {
    type: Number,
    default: 3,
  },
  multiple: {
    type: Boolean,
    default: true,
  },
  borderRadius: {
    type: String,
    default: '4px',
  },
}

export const uploadImgProps = {
  ...commonProps,
  height: {
    type: String,
    default: '148px',
  },
  width: {
    type: String,
    default: '148px',
  },
  title: {
    type: String,
    default: '',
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
  customStyle: {
    type: Object,
    default: () => {},
  },
  tip: {
    type: String,
    default: '',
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
  round: {
    type: Boolean,
    default: false,
  },
  drag: {
    type: Boolean,
    default: false,
  },
  // 自定义上传函数
  api: Function,
}
