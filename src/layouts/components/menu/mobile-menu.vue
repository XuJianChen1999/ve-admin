<!--
 * @Author: Xujianchen
 * @Date: 2026-01-13 17:22:55
 * @LastEditTime: 2026-01-21 21:54:31
 * @LastEditors: Xujianchen
 * @Description: 移动端菜单
-->
<template>
  <div class="mobile">
    <div v-if="isMobile" class="mobile-nav flex" @click="modelValue = true">
      <icon name="Menu" :color="getCssPropertyValue('--el-color-white')" size="26" />
    </div>

    <drawer
      :model-value="modelValue"
      direction="ltr"
      size="60%"
      blur
      :show-close="false"
      :with-header="false"
    >
      <el-scrollbar>
        <el-menu router :default-active="$route.path" unique-opened @select="modelValue = false">
          <aside-menu :menus="menus" />
        </el-menu>
      </el-scrollbar>
    </drawer>
  </div>
</template>

<script setup lang="ts">
import { getCssPropertyValue } from '@/utils/style'
import type { RouteItem } from '@/router/interface'
import useConfigStore from '@/stores/modules/config'
import Drawer from '@/components/drawer/index.vue'
import AsideMenu from '@/layouts/components/menu/aside-menu.vue'

const modelValue = defineModel<boolean>({ default: false })
defineProps<{
  menus: RouteItem[]
}>()

const isMobile = computed(() => useConfigStore().isMobile)
</script>

<style scoped lang="scss">
:deep(.el-drawer__body) {
  padding: 12px 0 !important;
  background-color: var(--el-bg-color) !important;
}

.mobile-nav {
  position: fixed;
  bottom: 16px;
  left: 12px;
  z-index: 10;
  width: 50px;
  height: 50px;
  justify-content: center;
  background-color: var(--el-color-primary);
  box-shadow: 0 2px 12px 0 var(--el-color-primary);
  border-radius: 50%;
  cursor: pointer;
}
</style>
