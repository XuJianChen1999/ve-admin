<!--
 * @Author: Xujianchen
 * @Date: 2026-02-15 10:32:10
 * @LastEditors: Xujianchen
 * @LastEditTime: 2026-02-15 16:08:31
 * @Description: 系统菜单
-->
<template>
  <div class="system-menu">
    <data-table 
      :data="menuList"
      :columns="columns"
      :border="false"
      :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
      :load="(row: ColumnProps, _treeNode: TreeNode, resolve: (children: any[]) => void) => resolve(row.children)"
      row-key="name"
      lazy
    >
    <template #label="{row}">
      <el-space>
        <icon
          v-if="row.meta.icon"
          :name="row.meta.icon"
          :type="row.meta?.iconType || IconTypeMap.ElIcon"
        />
        {{ row.label }}
      </el-space>
    </template>
    <template #action>
      <el-button type="primary" :icon="renderIcon({ name: 'view', size: 12 })" link
        >配置</el-button
      >
      <el-button type="warning" :icon="renderIcon({ name: 'form', type: IconTypeMap.Svg, size: 12 })" link
        >配置</el-button
      >
    </template>
  </data-table>
  </div>
</template>

<script setup lang="ts">
import { IconTypeMap } from '@/constant'
import { renderIcon } from '@/app/render'
import type { TreeNode } from 'element-plus'
import type { TableColumnAlign, ColumnProps } from '@/components/table/types'
import DataTable from '@/components/table/index.vue'
import useAuthStore from '@/stores/modules/auth'

const authStore = useAuthStore()

const menuList = ref([])

const columns = [
  { prop: 'label', label: '菜单名称', showOverflowTooltip: true },
  { prop: 'type', label: '菜单类型' },
  { prop: 'path', label: '路由path' },
  { prop: 'name', label: '路由name' },
  { prop: 'component', label: '组件路径' },
  { prop: 'action', label: 'meta说明' },
].map((item) => ({ ...item, align: 'left' as TableColumnAlign }))

const processMenus = (menus) => {
  return menus.map((item) => {
    return {
      ...item,
      component: item.component || item.path,
      label: item.meta.title,
      hasChildren: item.children && item.children.length,
      children: item.children ? processMenus(item.children) : null,
    }
  })
}

onMounted(() => {
  menuList.value = processMenus(authStore.menuList)
})
</script>
