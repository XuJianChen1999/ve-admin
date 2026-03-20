<template>
  <el-dropdown
    ref="dropdownRef"
    trigger="contextmenu"
    virtual-triggering
    :virtual-ref="triggerRef"
    @command="handleCommand"
  >
    <template #dropdown>
      <el-dropdown-menu class="menu-shadow">
        <slot :data="currentData">
          <template v-for="(item, _index) in menuList" :key="_index">
            <el-dropdown-item v-bind="item">{{ item.label }}</el-dropdown-item>
          </template>
        </slot>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script setup lang="ts">
import { ref, shallowRef, nextTick } from 'vue'
import type { DropdownInstance } from 'element-plus'

export interface ContextMenuItem {
  label: string
  command: string | number
  icon?: string | any
  disabled?: boolean
  divided?: boolean
  class?: string
}

export interface ContextMenuExpose<D = any> {
  open: (e: MouseEvent, data?: D) => void
}

const props = defineProps<{
  menuList?: ContextMenuItem[]
}>()
const emit = defineEmits<{
  (e: 'command', command: string | number, data: any | null): void
}>()

const dropdownRef = ref<DropdownInstance>()
const currentData = ref<any>(null)
const triggerRef = shallowRef({
  getBoundingClientRect: () =>
    ({
      width: 0,
      height: 0,
      top: 0,
      left: 0,
      bottom: 0,
      right: 0,
      x: 0,
      y: 0,
    }) as DOMRect,
})

const open = (e: MouseEvent, data?: any) => {
  e.preventDefault()
  currentData.value = data ?? null
  triggerRef.value = {
    getBoundingClientRect: () =>
      ({
        width: 0,
        height: 0,
        top: e.clientY,
        left: e.clientX,
        bottom: e.clientY,
        right: e.clientX,
        x: e.clientX,
        y: e.clientY,
      }) as DOMRect,
  }

  nextTick(() => {
    dropdownRef.value?.handleClose()
    nextTick(() => {
      dropdownRef.value?.handleOpen()
    })
  })
}

const handleCommand = (command: string | number) => {
  emit('command', command, currentData.value)
}

defineExpose<ContextMenuExpose>({ open })
</script>
