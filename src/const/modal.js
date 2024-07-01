import { MODEL_VALUE_KEY } from './index'

export const ModalProps = {
  modelValue: {
    type: Boolean,
    default: false,
  },
}

export const ModalEmits = [`update:${MODEL_VALUE_KEY}`, 'close', 'open']
