<!--
 * @Author: Xujianchen
 * @Date: 2026-02-15 10:32:10
 * @LastEditors: Xujianchen
 * @LastEditTime: 2026-03-27 15:27:30
 * @Description: 系统菜单
-->
<template>
  <div class="system-menu">
    <data-table
      :data="menuList"
      :columns="columns"
      :show-pagination="false"
      :show-search="false"
      :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
      :load="
        (row: ColumnProps, _treeNode: TreeNode, resolve: (children: any[]) => void) =>
          resolve(row.children!)
      "
      row-key="name"
      lazy
      border
    >
      <template #label="{ row }">
        <icon
          v-if="row.meta.icon"
          :name="row.meta.icon"
          :type="row.meta?.iconType || IconTypeMap.ElIcon"
        />
        <div class="label">{{ row.label }}</div>
      </template>
      <template #action="{ row }">
        <el-button type="primary" link @click="handleClick(row)">查看配置</el-button>
      </template>
    </data-table>

    <menu-config-modal ref="menuConfigRef" />
  </div>
</template>

<script setup lang="ts">
import type { ComponentInstance } from 'vue'
import type { TreeNode } from 'element-plus'
import type { RouteItem } from '@/router/types'
import type { ColumnProps } from '@/components/table/types'
import { IconTypeMap } from '@/constant'
import { useAuthStore } from '@/stores/modules/auth'
import DataTable from '@/components/table/index.vue'
import MenuConfigModal from './menu-config.vue'

const authStore = useAuthStore()

const menuConfigRef = ref<ComponentInstance<typeof MenuConfigModal>>()
const menuList = ref<RouteItem[]>([])

const columns: ColumnProps[] = [
  { label: '序号', type: 'index', width: 100 },
  { prop: 'label', label: '菜单名称', width: 300, showOverflowTooltip: true },
  {
    prop: 'type',
    label: '类型',
    tag: true,
    tagSize: 'small',
    width: 130,
    enum: [
      { label: '目录', value: 'folder', tagType: 'primary' },
      { label: '菜单', value: 'menu', tagType: 'success' },
    ],
    fieldNames: { label: 'label', value: 'value' },
  },
  { prop: 'path', label: '路由path' },
  { prop: 'name', label: '路由name' },
  { prop: 'componentPath', label: '组件路径', width: 400 },
  { prop: 'action', label: '说明', width: 150 },
]

const processMenus = (menus: RouteItem[]): RouteItem[] => {
  return menus.map((item: RouteItem) => {
    const hasChildren = item.children && item.children.length
    const path = hasChildren ? item.component || item.path : `@/views${item.path}/index.vue`

    return {
      ...item,
      componentPath: path,
      label: item.meta?.title,
      hasChildren,
      children: item.children ? processMenus(item.children) : null,
      type: hasChildren ? 'folder' : 'menu',
    }
  })
}

const handleClick = (row: RouteItem) => {
  menuConfigRef.value?.open(row)
}

onMounted(() => {
  menuList.value = processMenus(authStore.menuList)
})
</script>

<style scoped lang="scss">
@use '@/assets/styles/mixin.scss' as mixin;

:deep(.el-table .cell.el-tooltip) {
  display: flex;
  align-items: center;
  justify-content: center;
}
:deep(.table-action) {
  padding: 10px 0;
  margin-top: 0;
}

.system-menu {
  padding: 10px 20px 20px;
  background-color: var(--el-fill-color-blank);
  border-radius: var(--el-border-radius-base);
}
.label {
  margin-left: 5px;
  @include mixin.ellipsis;
}
</style>
