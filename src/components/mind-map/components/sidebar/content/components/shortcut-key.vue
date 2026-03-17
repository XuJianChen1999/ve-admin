<!--
 * @Author: Xujianchen
 * @Date: 2026-03-17 16:11:22
 * @LastEditTime: 2026-03-17 16:54:16
 * @LastEditors: Xujianchen
 * @Description: 侧边栏-快捷键
-->
<template>
  <sidebar-content :visible="isShow" title="快捷键">
    <div class="shortcut-key">
      <div v-for="item in shortcutKeyList" :key="item.type" class="shortcut-key-item">
        <div class="shortcut-key-item__title">{{ item.type }}</div>
        <div v-for="i in item.list" :key="i.value" class="shortcut-key-item__content flex">
          <el-space>
            <icon :name="i.icon" svg />
            <span class="name">{{ i.name }}</span>
          </el-space>
          <span class="value">{{ i.value }}</span>
        </div>
      </div>
    </div>
  </sidebar-content>
</template>

<script setup lang="ts">
import { shortcutKeyList } from '@/components/mind-map/components/sidebar/content/config'
import useSidebar from '@/components/mind-map/hooks/useSidebar'
import SidebarContent from '@/components/mind-map/components/sidebar/content/index.vue'

const { isShow } = useSidebar('shortcutKey')
</script>

<style scoped lang="scss">
.shortcut-key-item {
  margin-bottom: 36px;
  &:last-child {
    margin-bottom: 0;
  }
  &__title {
    font-size: 18px;
    font-weight: 500;
    color: var(--mind-map-dark-color);
    margin-bottom: 24px;
  }
  &__content {
    font-size: 14px;
    justify-content: space-between;
    margin-bottom: 14px;
    .name {
      color: var(--el-text-color-regular);
    }
    .value {
      color: var(--el-text-color-placeholder);
      white-space: nowrap;
    }
  }
}
</style>
