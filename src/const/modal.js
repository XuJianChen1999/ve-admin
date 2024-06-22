export const ModalProps = {
  modelValue: {
    type: Boolean,
    default: false,
  },
}

export const ModalEmits = ['update:modelValue', 'close', 'open']
