<!--
 * @Author: Xujianchen
 * @Date: 2026-01-13 18:20:21
 * @LastEditTime: 2026-01-20 17:16:44
 * @LastEditors: Xujianchen
 * @Description: 抽屉组件
-->
<template>
  <el-drawer
    ref="drawerRef"
    v-model="modelValue"
    :modal-class="drawerModalClass"
    v-bind="$attrs"
    @open="emits('open')"
    @close="close"
  >
    <template v-for="(_, name) in $slots" #[name]="slotData" :key="name">
      <slot :name="name" v-bind="slotData" />
    </template>
  </el-drawer>
</template>

<script setup lang="ts">
import { ElDrawer } from 'element-plus'
import useConfigStore from '@/stores/modules/config'
import useAutoExpose from '@/hooks/useAutoExpose'

interface DrawerProps {
  followConfigBlur?: boolean
  blur?: boolean
  modalClass?: string | undefined
}

const modelValue = defineModel<boolean>({ default: false })
const props = withDefaults(defineProps<DrawerProps>(), {
  followConfigBlur: false,
  blur: true,
  modalClass: 'blur-overlay',
})
const emits = defineEmits<{
  (e: 'open'): void
  (e: 'close'): void
}>()

const configStore = useConfigStore()

const drawerRef = ref<InstanceType<typeof ElDrawer> | null>(null)

const globalBlur = computed(() => configStore.config.isBlur)
const drawerModalClass = computed((): string => {
  const { modalClass, blur, followConfigBlur } = props
  const enableBlur = followConfigBlur ? globalBlur.value : blur

  return enableBlur ? modalClass : ''
})

const close = () => {
  if (!modelValue.value) return
  modelValue.value = false
  emits('close')
}

const handleClose = () => {
  drawerRef.value?.handleClose()
  close()
}

const exposed = {
  handleClose,
}

defineExpose(exposed)

useAutoExpose(exposed, drawerRef)
</script>

<style>
:deep(.el-drawer__header) {
  padding-bottom: var(--el-drawer-padding-primary) !important;
  border-bottom: 1px solid var(--el-color-primary) !important;
}
</style>
