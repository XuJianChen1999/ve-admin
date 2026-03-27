import { ElDrawer, type DialogInstance } from 'element-plus'
import type { Component } from 'vue'
import useConfigStore from '@/stores/modules/config'

export type RenderAsType = 'dialog' | 'drawer'

export interface UseModalState {
  modalData: Ref<any>
  modalRef: Ref<any>
  modalVisible: Ref<boolean>
  Modal: Component
  modalWidth: Ref<string>
  open: () => void
  close: () => void
}

const componentMap: Record<RenderAsType, () => Promise<Component>> = {
  dialog: () => import('@/components/dialog/index.vue'),
  drawer: () => import('@/components/drawer/index.vue'),
}

const useModal = (renderAsType: RenderAsType = 'dialog', props: any = {}): UseModalState => {
  const configStore = useConfigStore()

  const modalRef = ref<any>(null)
  const modalVisible = ref<boolean>(false)
  const modalData = ref<any>({})
  const ModalComponent = defineAsyncComponent(componentMap[renderAsType])

  const modalWidth = computed(() => (configStore.isMobile ? '90%' : ''))
  const computedProps = computed(() => {
    const width = modalWidth.value
    if (renderAsType === 'dialog') {
      return {
        ...props,
        width,
      }
    }
    return {
      ...props,
      size: width,
    }
  })

  const open = (data: any = {}) => {
    if (modalVisible.value) return
    modalVisible.value = true

    if (data) {
      modalData.value = data
    }
  }

  const close = () => {
    if (!modalVisible.value) return
    modalVisible.value = false
    modalData.value = {}
  }

  const Modal = defineComponent({
    inheritAttrs: false,
    setup(_, { slots, attrs }) {
      return () =>
        h(
          ModalComponent,
          {
            ...computedProps.value,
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
    modalWidth,
    modalData,
    open,
    close,
    Modal,
  }
}

export default useModal
