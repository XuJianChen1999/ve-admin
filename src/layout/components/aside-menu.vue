<!--
 * @Author: Xujianchen
 * @Date: 2024-06-22 11:15:25
 * @LastEditors: xujianchen
 * @LastEditTime: 2024-06-26 17:35:10
 * @Description: pc、移动端菜单
-->
<template>
  <template v-for="(item, index) in menus" :key="item.path">
    <el-menu-item v-if="!hasChildren(item)" :index="item.path" @click="handleClickMenu(item)">
      <menu-icon :meta="item.meta" />
      <template #title>{{ item.meta.title }}</template>
    </el-menu-item>
    <el-sub-menu v-else :index="index + 1 + ''">
      <template #title>
        <menu-icon :meta="item.meta" />
        <span>{{ item.meta.title }}</span>
      </template>
      <aside-menu :menus="item.children" />
    </el-sub-menu>
  </template>
</template>

<script setup>
defineProps({
  menus: Array,
  collapse: Boolean,
})

const MenuIcon = defineAsyncComponent(() => import('./menu-icon'))

const router = useRouter()

function handleClickMenu(item) {
  if (item.meta.type === 'link') {
    return window.open(item.path, '_blank')
  }
  router.push(item.path)
}

function hasChildren(item) {
  return item.children && !item.children.every((item) => item.meta.hidden)
}
</script>
