<!--
 * @Author: Xujianchen
 * @Date: 2026-01-13 18:20:21
 * @LastEditTime: 2026-02-28 08:44:50
 * @LastEditors: Xujianchen
 * @Description: 抽屉组件
-->
<template>
  <transition name="blur-fade">
    <div v-if="modelValue && hasBlur" class="blur-overlay" @click.stop="clickOverlay" />
  </transition>
  <el-drawer
    :ref="changeRef"
    v-bind="bindAttrs"
    v-model="modelValue"
    @open="emits('open')"
    @close="close"
  >
    <template #header>
      <slot name="header">
        <div class="drawer-header flex">
          <h3>{{ title }}</h3>
          <div v-if="closeable" class="icon-box" @click="close">
            <icon name="Close" />
          </div>
        </div>
      </slot>
    </template>
    <slot></slot>
    <template #footer>
      <div :class="['drawer-footer', { 'is-border': hasFooterSlot }]">
        <slot name="footer"></slot>
      </div>
    </template>
  </el-drawer>
</template>

<script setup lang="ts">
import type { ComponentInstance } from 'vue'
import type { DrawerInstance } from 'element-plus/es/components/drawer'
import { ElDrawer, drawerProps } from 'element-plus'
import { useConfigStore } from '@/stores/modules/config'

const modelValue = defineModel<boolean>({ default: false })
const props = defineProps({
  ...drawerProps,
  followConfigBlur: {
    type: Boolean,
    default: false,
  },
  blur: {
    type: Boolean,
    default: false,
  },
  closeable: {
    type: Boolean,
    default: true,
  },
  modalClass: String,
})
const emits = defineEmits<{
  (e: 'open'): void
  (e: 'close'): void
}>()

const slots = useSlots()
const configStore = useConfigStore()

const drawerRef = ref<InstanceType<typeof ElDrawer> | null>(null)
const bindAttrs = ref<any>(null)
const instance = getCurrentInstance()

const hasFooterSlot = computed(() => !!slots.footer)
const globalBlur = computed<boolean>(() => configStore.config.isBlur)
const hasBlur = computed(() => {
  const { blur, followConfigBlur } = props
  return followConfigBlur ? globalBlur.value : blur
})

watch(
  () => modelValue.value,
  async (newVal) => {
    if (!newVal) return

    await nextTick()
    const { modalClass, blur, followConfigBlur, size: drawerSize } = props
    const enableBlur = followConfigBlur ? globalBlur.value : blur
    const size = drawerSize ?? (configStore.isMobile ? '85%' : '40%')

    bindAttrs.value = {
      ...props,
      size,
      showClose: false,
      modalClass: enableBlur ? 'blur-overlay' : modalClass,
      modal: !hasBlur.value,
      modalPenetrable: hasBlur.value,
    }
  }
)

const close = () => {
  modelValue.value = false
  emits('close')
}

const handleClose = () => {
  drawerRef.value?.handleClose()
  close()
}

const clickOverlay = () => {
  modelValue.value = false
  emits('close')
}

const changeRef = (exposed: typeof ElDrawer) => {
  instance!.exposed = {
    ...exposed,
    handleClose,
  }
}

defineExpose({} as ComponentInstance<DrawerInstance>)
</script>

<style>
/* 遮罩淡入淡出动画 */
.blur-fade-enter-active,
.blur-fade-leave-active {
  transition: opacity 0.25s ease;
}

.blur-fade-enter-from,
.blur-fade-leave-to {
  opacity: 0;
}
</style>
<style scoped lang="scss">
.drawer-header {
  justify-content: space-between;
}
.drawer-footer {
  padding: 10px 20px;
  &.is-border {
    border-top: 1px solid var(--el-border-color);
  }
}
</style>
