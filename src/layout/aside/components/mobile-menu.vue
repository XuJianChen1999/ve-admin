<template>
  <div class="mobile">
    <div class="mobile-nav flex" @click="visible = !visible">
      <icon name="Menu" :color="getCssPropertyValue('--el-color-white')" size="26" />
    </div>

    <el-drawer
      v-model="visible"
      direction="ltr"
      size="60%"
      :show-close="false"
      :with-header="false"
    >
      <el-scrollbar>
        <el-menu
          router
          :default-active="$route.path"
          unique-opened
          class="mobile-menu"
          :style="{ 'background-color': 'var(--el-color-white)' }"
          @select="visible = false"
        >
          <aside-menu :menus="menus" />
        </el-menu>
      </el-scrollbar>
    </el-drawer>
  </div>
</template>

<script setup>
import { getCssPropertyValue } from '@/app/style'
import { cssVars } from '@/const'
import useConfigStore from '@/store/config'
import Icon from '@/components/icon'
import AsideMenu from './aside-menu'

defineProps({ menus: Array })

const visible = ref(false)

const background = computed(() =>
  useConfigStore().globalConfig.isDarkAside ? '#001529' : cssVars.colorWhite,
)
</script>

<style lang="scss" scoped>
:deep(.el-drawer__body) {
  padding: $space-medium-s 0 !important;
  background-color: v-bind(background);
}
:deep(.el-overlay) {
  background-color: rgba(0, 0, 0, 0.2) !important;
  backdrop-filter: blur(5px) !important;
}
.mobile-menu {
  :deep(.el-menu) {
    background-color: var(--el-color-white) !important;
  }
  :deep(.el-menu-item),
  :deep(.el-sub-menu__title) {
    color: var(--el-menu-text-color);
  }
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
