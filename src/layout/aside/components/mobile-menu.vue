<template>
  <div class="mobile">
    <div
      class="mobile-nav flex"
      @click="open"
    >
      <icon
        name="Menu"
        :color="getCssPropertyValue('--el-color-white')"
        size="26"
      />
    </div>

    <drawer
      v-model="visible"
      direction="ltr"
      size="60%"
      is-blur
      :show-close="false"
      :with-header="false"
    >
      <el-scrollbar>
        <el-menu
          router
          :default-active="$route.path"
          unique-opened
          @select="close"
        >
          <aside-menu :menus="menus" />
        </el-menu>
      </el-scrollbar>
    </drawer>
  </div>
</template>

<script setup>
import { getCssPropertyValue } from '@/app/style'
import useModal from '@/hooks/useModal'
import Drawer from '@/components/modal/drawer'
import AsideMenu from './aside-menu'

defineProps({ menus: Array })

const { visible, open, close } = useModal()
</script>

<style lang="scss" scoped>
:deep(.el-drawer__body) {
  padding: $space-medium-s 0 !important;
  background-color: var(--el-bg-color) !important;
}

.mobile-nav {
  position: fixed;
  bottom: $space-large;
  left: $space-medium-s;
  z-index: 10;
  width: 50px;
  height: 50px;
  justify-content: center;
  background-color: var(--el-color-primary);
  box-shadow: 0 2px 12px 0 var(--el-color-primary);
  border-radius: 50%;
}
</style>
