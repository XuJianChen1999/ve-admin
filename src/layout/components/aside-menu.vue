<!--
 * @Author: Xujianchen
 * @Date: 2024-06-22 11:15:25
 * @LastEditors: xujianchen
 * @LastEditTime: 2024-06-27 15:47:39
 * @Description: pc、移动端菜单
-->
<template>
  <template v-for="(item, index) in menus" :key="item.path">
    <el-menu-item v-if="!hasChildren(item)" :index="item.path" @click="handleClickMenu(item)">
      <icon v-show="item.meta.icon" :name="item.meta?.icon" :type="item.meta?.iconType" />
      <template #title>{{ item.meta.title }}</template>
    </el-menu-item>
    <el-sub-menu v-else :index="index + 1 + ''">
      <template #title>
        <icon v-show="item.meta.icon" :name="item.meta?.icon" :type="item.meta?.iconType" />
        <span>{{ item.meta.title }}</span>
      </template>
      <aside-menu :menus="item.children" />
    </el-sub-menu>
  </template>
</template>

<script setup>
import { ROUTE_TYPE } from '@/const/router'

defineProps({ menus: Array })

const Icon = defineAsyncComponent(() => import('@/components/icon'))

const router = useRouter()

function handleClickMenu(item) {
  if (item.meta.type === ROUTE_TYPE.LINK) {
    return window.open(item.path, '_blank')
  }
  router.push(item.path)
}

function hasChildren(item) {
  return item.children && !item.children.every((item) => item.meta.hidden)
}
</script>
