<!--
 * @Author: Xujianchen
 * @Date: 2026-01-19 18:03:07
 * @LastEditTime: 2026-04-01 21:35:15
 * @LastEditors: Xujianchen
 * @Description: Dialog组件
-->
<template>
  <RenderDialog />
</template>

<script setup lang="ts" name="AppDialog">
import type { DialogProps, DialogEmits, DialogInstance } from '@/components/dialog/types'
import { ElDialog, ElScrollbar, ElButton } from 'element-plus'
import { RenderHeader, RenderBody, RenderFooter } from '@/components/dialog/render'
import { useConfigStore } from '@/stores/modules/config'
import Icon from '@/components/icon/index.vue'

defineOptions({ name: 'AppDialog' })
const modelValue = defineModel<boolean>({ default: false })
const props = withDefaults(defineProps<DialogProps>(), {
  fullscreen: false,
  showFullscreen: true,
  scrollable: true,
  closeable: true,
  showFooter: true,
  blur: false,
  followConfigBlur: false,
  modalClass: 'blur-overlay',
  cancelText: '关闭',
  height: 600,
})
const emits = defineEmits<DialogEmits>()

const contentRef = ref<HTMLDivElement | null>(null)
const isFullscreen = ref<boolean>(props.fullscreen)
const instance = getCurrentInstance()

const attrs = useAttrs()
const slots = useSlots()
const configStore = useConfigStore()

const width = computed<string>(() => `${configStore.isMobile ? '90%' : (attrs?.width ?? '40%')}`)
const globalBlur = computed<boolean>(() => configStore.config.isBlur)
const modalClass = computed<string | null>(() => {
  const { followConfigBlur, blur, modalClass: modalClassName } = props
  const shouldShowModalClass = (globalBlur.value && followConfigBlur) || (!followConfigBlur && blur)

  return shouldShowModalClass ? modalClassName : null
})

const changeRef = (exposed: DialogInstance) => {
  instance!.exposed = { ...exposed, isFullscreen, close }
}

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
  state: { isFullscreen },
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
      ref: (exposed) => changeRef(exposed as DialogInstance),
      modelValue: modelValue.value,
      'onUpdate:modelValue': (val: boolean) => {
        if (!val) {
          close()
        }
      },
      showClose: false,
      fullscreen: isFullscreen.value,
      modalClass: modalClass.value!,
      ...attrs,
      width: width.value,
      onOpen: () => emits('open'),
    },
    {
      header: () => RenderHeader(ctx),
      default: () => RenderBody(ctx, contentRef),
      footer: () => RenderFooter(ctx),
    }
  )
}
</script>

<style lang="scss">
.el-dialog {
  &.is-fullscreen {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    .el-dialog__body {
      display: flex;
      flex-direction: column;
      overflow: hidden;
      flex: 1;
    }
  }
  &--center {
    .dialog-header {
      justify-content: center;
    }
  }
  &__header {
    padding-bottom: calc(var(--el-dialog-padding-primary) + var(--app-spacing-small)) !important;
  }
}

.dialog {
  &-header {
    position: relative;
    display: flex;
    align-items: center;
    padding-top: calc(var(--el-dialog-padding-primary) / 4);
    &__title {
      font-size: 18px;
    }
    &__btns {
      position: absolute;
      right: -8px;
      display: flex;
      justify-content: flex-end;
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
