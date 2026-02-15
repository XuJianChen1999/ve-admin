import { ElDrawer, type DialogInstance } from 'element-plus'
import type { Component } from 'vue'
import useConfigStore from '@/stores/modules/config'

export type RenderAsType = 'dialog' | 'drawer'

export interface UseModalState {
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

<<<<<<< HEAD
const useModal = (renderAsType: RenderAsType = 'dialog', props: any = {}): UseModalState => {
  const configStore = useConfigStore()

=======
const useModal = (componentType: ModalType = 'dialog', props: any = {}): UseModalState => {
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
  const modalRef = ref<any>(null)
  const modalVisible = ref<boolean>(false)
  const ModalComponent = defineAsyncComponent(componentMap[renderAsType])

  const modalWidth = computed(() => (configStore.isMobile ? '90%' : ''))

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
    modalWidth,
    open,
    close,
    Modal,
  }
}

export default useModal
