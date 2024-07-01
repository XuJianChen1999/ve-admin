import { updateModelValue } from '@/utils/utils'

export default function useModal() {
  const visible = ref(false)
  const modalData = ref({})

  function open(data) {
    if (data) modalData.value = data
    visible.value = true
  }

  function close(emit) {
    updateModelValue({ emit })
    visible.value = false
  }

  return {
    visible,
    modalData,
    open,
    close,
  }
}
