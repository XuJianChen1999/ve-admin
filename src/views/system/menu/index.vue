<template>
  <Wrapper>
    <data-table
      :data="tMenus"
      :columns="columns"
      :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
      :load="(row, treeNode, resolve) => resolve(row.children)"
      row-key="name"
      lazy
    >
      <template #action="{ item }">
        <el-button type="primary" @click="open(item.meta)">meta配置</el-button>
      </template>
    </data-table>

    <preview-meta-modal v-model="visible" :meta="modalData" />
  </Wrapper>
</template>

<script setup>
import { getDynamicMenus } from '@/router/utils'
import useModal from '@/hooks/useModal'
import DataTable from '@/components/table'
import PreviewMetaModal from './components/preview-meta-modal'

const { visible, modalData, open } = useModal()

// const visible = ref(false)
// const metaConfig = ref({})
const tMenus = processMenus(getDynamicMenus())
const columns = [
  { prop: 'label', label: '菜单名称' },
  { prop: 'path', label: '路由path' },
  { prop: 'name', label: '路由name' },
  { slot: 'action', label: '查看meta说明' },
].map((item) => ({ ...item, align: 'left' }))

// function openModal(meta) {
//   metaConfig.value = meta
//   visible.value = true
// }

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
