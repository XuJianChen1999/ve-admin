import { ElDrawer, type DialogInstance } from 'element-plus'
import type { Component } from 'vue'

export type ModalType = 'dialog' | 'drawer'
export interface UseModalState {
  modalRef: Ref<any>
  modalVisible: Ref<boolean>
  Modal: Component
  open: () => void
  close: () => void
}

const componentMap: Record<ModalType, () => Promise<Component>> = {
  dialog: () => import('@/components/dialog/index.vue'),
  drawer: () => import('@/components/drawer/index.vue'),
}

const useModal = (componentType: ModalType = 'dialog', props: any = {}): UseModalState => {
  const modalRef = ref<any>(null)
  const modalVisible = ref<boolean>(false)
  const ModalComponent = defineAsyncComponent(componentMap[componentType])

  const open = () => {
    if (modalVisible.value) return
    modalVisible.value = true
  }

  const close = () => {
    if (!modalVisible.value) return
    modalVisible.value = false
  }

  const Modal = defineComponent({
    inheritAttrs: false,
    setup(_, { slots, attrs }) {
      return () =>
        h(
          ModalComponent,
          {
            ...props,
            ...attrs,
            ref: (el: DialogInstance | InstanceType<typeof ElDrawer>) => {
              if (el) {
                modalRef.value = el.$.exposed || el
              }
            },
            modelValue: modalVisible.value,
            'onUpdate:modelValue': (val: boolean) => {
              if (!val) close()
            },
          },
          slots
        )
    },
  })

  return {
    modalVisible,
    modalRef,
    open,
    close,
    Modal,
  }
}

export default useModal
