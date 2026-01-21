<!--
 * @Author: Xujianchen
 * @Date: 2026-01-19 18:03:07
 * @LastEditTime: 2026-01-21 08:48:11
 * @LastEditors: Xujianchen
 * @Description: Dialog组件
-->
<template>
  <RenderDialog />
</template>

<script setup lang="ts" name="AppDialog">
import {
  ElDialog,
  ElScrollbar,
  ElButton,
  type DialogInstance as ElDialogInstance,
} from 'element-plus'
import { useElementSize } from '@vueuse/core'
import type { DialogProps, DialogEmits, DialogInstance, DialogExpose } from './interface'
import { RenderHeader, RenderBody, RenderFooter } from './render'
import useAutoExpose from '@/hooks/useAutoExpose'
import Icon from '@/components/icon/index.vue'
import useConfigStore from '@/stores/modules/config'

defineOptions({ name: 'AppDialog' })
const modelValue = defineModel<boolean>({ default: false })
const props = withDefaults(defineProps<DialogProps>(), {
  fullscreen: false,
  showFullscreen: true,
  scrollable: true,
  closeable: true,
  showFooter: true,
  blur: true,
  followConfigBlur: false,
  modalClass: 'blur-overlay',
  cancelText: '关闭',
  height: 600,
})
const emits = defineEmits<DialogEmits>()

const dialogRef = ref<ElDialogInstance>()
const contentRef = ref<HTMLDivElement | null>(null)
const isFullscreen = ref<boolean>(props.fullscreen)

const attrs = useAttrs()
const slots = useSlots()
const configStore = useConfigStore()
const { height: actualHeight } = useElementSize(contentRef)

const dialogWidth = computed((): string => `${configStore.isMobile ? 90 : 50}%`)
const globalBlur = computed((): boolean => configStore.config.isBlur)
const modalClass = computed((): string | null => {
  const { followConfigBlur, blur, modalClass: modalClassName } = props
  const shouldShowModalClass = (globalBlur.value && followConfigBlur) || (!followConfigBlur && blur)

  return shouldShowModalClass ? modalClassName : null
})

const close = () => {
  if (!modelValue.value) return

  modelValue.value = false
  isFullscreen.value = false
  emits('close')
}

const renderContext = computed(() => ({
  props,
  attrs,
  slots,
  state: { isFullscreen, actualHeight },
  methods: { close },
  components: {
    ElScrollbar,
    ElButton,
    Icon,
  },
}))

const RenderDialog = () => {
  const ctx = renderContext.value
  return h(
    ElDialog,
    {
      ref: dialogRef,
      modelValue: modelValue.value,
      'onUpdate:modelValue': (val: boolean) => {
        if (!val) {
          close()
        }
      },
      showClose: false,
      fullscreen: isFullscreen.value,
      width: dialogWidth.value,
      modalClass: modalClass.value!,
      ...attrs,
      onOpen: () => emits('open'),
    },
    {
      header: () => RenderHeader(ctx),
      default: () => RenderBody(ctx, contentRef),
      footer: () => RenderFooter(ctx),
    }
  )
}

const exposed: DialogExpose = {
  close,
  isFullscreen,
}

defineExpose(exposed as DialogInstance)

useAutoExpose(exposed, dialogRef)

if (typeof attrs.onRegister === 'function') {
  attrs.onRegister(exposed)
}
</script>

<style lang="scss">
.el-dialog.is-fullscreen {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.el-dialog.is-fullscreen .el-dialog__body {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  flex: 1;
}

.dialog {
  &-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    &__title {
      font-size: $font-size-large;
    }
    &__btns {
      flex: 1;
      display: flex;
      justify-content: flex-end;
      margin-right: -8px;
    }
  }
  &-body {
    &__measure {
      width: 100%;
      display: flow-root;
    }
  }
  &-scrollbar {
    flex: 1;
  }
  &-fullscreen {
    height: 100% !important;
  }
}
</style>
