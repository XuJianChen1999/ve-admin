<!--
 * @Author: Xujianchen
 * @Date: 2024-06-22 11:15:25
 * @LastEditors: xujianchen
 * @LastEditTime: 2024-06-25 14:47:16
 * @Description: pc、移动端菜单
-->
<template>
  <template v-for="(item, index) in menus" :key="item.path">
    <el-menu-item v-if="!hasChildren(item)" :index="item.path">
      <a
        v-if="item.meta && item.meta.type === 'link'"
        :href="item.path"
        target="_blank"
        @click.stop="() => {}"
      />
      <menu-icon :meta="item.meta" :insert-space="false" />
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
defineProps({ menus: Array })

const MenuIcon = defineAsyncComponent(() => import('./menu-icon'))

function hasChildren(item) {
  return item.children && !item.children.every((item) => item.meta.hidden)
}
</script>
