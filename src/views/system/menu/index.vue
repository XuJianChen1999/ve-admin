<template>
  <Wrapper>
    <data-table
      :data="tMenus"
      :columns="columns"
      :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
      :load="loadChildren"
      row-key="name"
      lazy
    >
      <template #action="{ item }">
        <el-button type="primary" @click="openModal(item.meta)">meta配置</el-button>
      </template>
    </data-table>

    <preview-meta-modal v-model="visible" :meta="metaConfig" />
  </Wrapper>
</template>

<script setup>
import { getDynamicMenus } from '@/router/utils'
import DataTable from '@/components/table'
import PreviewMetaModal from './components/preview-meta-modal'

const visible = ref(false)
const metaConfig = ref({})
const tMenus = processMenus(getDynamicMenus())
const columns = [
  { prop: 'label', label: '菜单名称' },
  { prop: 'path', label: '路由path' },
  { prop: 'name', label: '路由name' },
  { slot: 'action', label: '查看meta说明' },
].map((item) => ({ ...item, align: 'left' }))

function openModal(meta) {
  console.log(meta)
  metaConfig.value = meta
  visible.value = true
}

function loadChildren(row, treeNode, resolve) {
  console.log(row, treeNode)
  setTimeout(() => {
    resolve(row.children)
  }, 1000)
}

function processMenus(menuList) {
  return menuList.map((item) => {
    return {
      ...item,
      label: item.meta.title,
      hasChildren: item.children && item.children.length,
      children: item.children ? processMenus(item.children) : null,
    }
  })
}
</script>
