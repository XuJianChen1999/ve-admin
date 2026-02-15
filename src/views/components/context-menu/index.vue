<template>
  <el-card shadow="never" header="右键菜单">
    <div class="flex">
      <div
        v-for="item in options"
        :key="item.id"
        class="row"
        @contextmenu="($event) => handleContextMenu($event, item)"
      >
        {{ item.name }}
      </div>
    </div>
    <ContextMenu ref="menuRef" :menu-list="myOptions" @command="onMenuAction" />
  </el-card>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import ContextMenu, { type ContextMenuItem } from '@/components/context-menu/index.vue'
import { renderIcon } from '@/app/render'
import { IconTypeMap } from '@/constant'

const menuRef = ref<InstanceType<typeof ContextMenu>>()
const active = ref<number>(0)
const options = [
  { id: 1, name: '右键菜单1' },
  { id: 2, name: '右键菜单2' },
]

const myOptions = computed<ContextMenuItem[]>(() => {
  const baseMenus = [
    { label: '编辑名称', command: 'edit', icon: renderIcon({ name: 'edit' }) },
    { label: '分享链接', command: 'share', icon: renderIcon({ name: 'share' }) },
    {
      label: '锁定项目',
      command: 'lock',
      icon: renderIcon({ name: 'lock' }),
      divided: true,
      disabled: true,
    },
    {
      label: '删除',
      command: 'delete',
      icon: renderIcon({ name: 'delete' }),
      class: 'dropdown-item__danger',
    },
  ]

  return active.value === 1
    ? baseMenus
    : [
        {
          label: '查看pdf',
          command: 'pdf',
          icon: renderIcon({ name: 'edit', type: IconTypeMap.Svg }),
        },
        {
          label: '前往github',
          command: 'github',
          icon: renderIcon({ name: 'github', type: IconTypeMap.Svg }),
        },
      ]
})

const handleContextMenu = (e: MouseEvent, item: any) => {
  active.value = item.id
  menuRef.value?.open(e, item)
}

const onMenuAction = (command: string | number, data: any) => {
  console.log('触发命令:', command, '对应数据:', data)

  if (command === 'delete') {
    // 执行删除逻辑
  }
}
</script>

<style scoped>
.row {
  width: 120px;
  height: 50px;
}
</style>
