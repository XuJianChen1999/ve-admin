export const uploadProps = {
  height: {
    type: Number,
    default: 148,
  },
  width: {
    type: Number,
    default: 148,
  },
  title: {
    type: String,
    default: '',
  },
  icon: {
    type: String,
    default: 'Plus',
  },
  action: {
    type: String,
    default: '',
  },
  apiObj: {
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
    default: 1,
  },
  autoUpload: {
    type: Boolean,
    default: true,
  },
  showFileList: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  round: {
    type: Boolean,
    default: false,
  },
  onSuccess: {
    type: Function,
    default: () => {
      return true
    },
  },
}
