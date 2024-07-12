export const ModalProps = {
  title: {
    type: String,
    default: '',
  },
  fullscreen: {
    type: Boolean,
    default: false,
  },
  showFullscreen: {
    type: Boolean,
    default: true,
  },
  showClose: {
    type: Boolean,
    default: true,
  },
  showFooter: {
    type: Boolean,
    default: true,
  },
  cancelText: {
    type: String,
    default: '关闭',
  },
  scrollable: {
    type: Boolean,
    default: false,
  },
  height: {
    type: [String, Number],
    default: 600,
  },
  // 是否展示模糊背景
  isBlur: {
    type: Boolean,
    default: false,
  },
  // 是否跟随全局isBlur配置
  followConfigBlur: {
    type: Boolean,
    default: true,
  },
  modalClass: {
    type: String,
    default: 'blur-overlay',
  },
}

export const DrawerProps = {
  isBlur: {
    type: Boolean,
    default: false,
  },
  // 是否跟随全局isBlur配置
  followConfigBlur: {
    type: Boolean,
    default: true,
  },
  modalClass: {
    type: String,
    default: 'blur-overlay',
  },
}
