<!--
 * @Author: Xujianchen
 * @Date: 2026-03-03 16:08:13
 * @LastEditTime: 2026-04-01 21:58:32
 * @LastEditors: Xujianchen
 * @Description: 右键菜单
-->
<template>
  <div class="context-menu">
    <slot>
      <context-menu :ref="changeRef" :menu-list="menuList" @command="handleCommand" />
    </slot>
  </div>
</template>

<script setup lang="ts">
import type { ContextMenuItem } from '@/components/context-menu/index.vue'
import { renderIcon } from '@/app/render'
import { message } from '@/app/message'
import { useMenuEvents } from '@/components/logic-flow/hooks/useMenuEvents'
import ContextMenu from '@/components/context-menu/index.vue'

type ContextMenuInstance = InstanceType<typeof ContextMenu>
export type ContextMenuProps = {
  data: any // 右键点击的元素数据
  menus?: ContextMenuItem[] | null
}
export type ContextMenuEmits = {
  (e: 'delete'): void
  (e: 'copy', data: any): void
  (e: 'edit', data: any): void
  (e: 'add', data: any): void
}

const props = defineProps<ContextMenuProps>()
const emits = defineEmits<ContextMenuEmits>()

const { handleDelete, handleCopy, handleEditOrAdd } = useMenuEvents(props, emits)

const menuList = ref<ContextMenuItem[]>([])
const instance = getCurrentInstance()

onMounted(() => {
  menuList.value = props.menus ?? [
    { label: '复制节点', command: 'handleCopy', icon: renderIcon({ name: 'copy', svg: true }) },
    { label: '新增文本', command: 'add', icon: renderIcon({ name: 'plus-circle', svg: true }) },
    { label: '编辑文本', command: 'edit', icon: renderIcon({ name: 'edit', svg: true }) },
    {
      label: '删除',
      command: 'handleDelete',
      icon: renderIcon({ name: 'delete', svg: true }),
      class: 'dropdown-item__danger',
    },
  ]
})

const handleCommand = async (command: string | number) => {
  if (command === 'handleDelete') {
    handleDelete()
  } else if (command === 'handleCopy') {
    await handleCopy()
    message.success('复制成功', { lightMode: true })
  } else if (command === 'edit' || command === 'add') {
    await handleEditOrAdd(command)
  }
}

const changeRef = (exposed: Element | ComponentPublicInstance | null) => {
  instance!.exposed = exposed as unknown as ContextMenuInstance
}
</script>
