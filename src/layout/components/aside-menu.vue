<!--
 * @Author: Xujianchen
 * @Date: 2024-06-22 11:15:25
 * @LastEditors: xujianchen
 * @LastEditTime: 2024-06-22 14:47:34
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
      <el-icon v-if="item.meta && item.meta.icon">
        <component :is="item.meta.icon" />
      </el-icon>
      <template #title>{{ item.meta.title }}</template>
    </el-menu-item>
    <el-sub-menu v-else :index="index + 1 + ''">
      <template #title>
        <el-icon v-if="item.meta && item.meta.icon">
          <component :is="item.meta.icon" />
        </el-icon>
        <span>{{ item.meta.title }}</span>
      </template>
      <aside-menu :menus="item.children" />
    </el-sub-menu>
  </template>
</template>

<script setup>
defineProps({ menus: Array })

function hasChildren(item) {
  return item.children && !item.children.every((item) => item.meta.hidden)
}
</script>
