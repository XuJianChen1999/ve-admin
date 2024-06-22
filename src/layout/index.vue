<template>
  <el-container>
    <aside-bar :menus="menuList" />
    <el-container style="display: flex; flex-direction: column">
      <header-bar />
      <div class="admin-body el-container">
        <router-view v-slot="{ Component }">
          <transition name="fade-transform" mode="out-in">
            <!-- <keep-alive :include="getKeepAliveRoutes()"> -->
            <component :is="Component" :key="$route.fullPath" />
            <!-- </keep-alive> -->
          </transition>
        </router-view>
      </div>
      <div v-show="isShowFooter" class="footer">版权所有</div>
    </el-container>
  </el-container>
</template>

<script setup>
import { getDynamicMenus, filterUrl } from '@/router/utils'
import { isMobileDev } from '@/utils/regexp'
import useConfigStore from '@/store/config'
import HeaderBar from './header'
import AsideBar from './aside'

const configStore = useConfigStore()

const isShowFooter = computed(() => configStore.globalConfig.isShowFooter)

const menuList = ref([])

onMounted(() => {
  getAsideMenus()
  isMobileDevice()
  window.addEventListener('resize', isMobileDevice)
})

onUnmounted(() => window.removeEventListener('resize', isMobileDevice))

function getAsideMenus() {
  const menus = getDynamicMenus()
  const filterMenus = filterUrl(menus)
  menuList.value = filterMenus

  return filterMenus
}

function isMobileDevice() {
  const isMobile = isMobileDev()
  configStore.setIsMobile(isMobile)
  configStore.setConfig('isCollapse', document.body.clientWidth <= 900 || isMobile)
}
</script>

<style lang="scss" scoped>
:deep(.el-aside) {
  height: 100%;
  transition: width 0.5s;
  -webkit-transition: width 0.5s;
  -moz-transition: width 0.5s;
  -o-transition: width 0.5s;
  -ms-transition: width 0.5s;
  background-color: var(--el-menu-bg-color);
  border-right: 1px solid var(--el-menu-border-color);
}
:deep(.el-scrollbar) {
  height: auto;
}
:deep(.el-menu) {
  border-right: none;
}
:deep(.el-menu-item.is-active) {
  color: var(--el-color-white);
  background-color: var(--el-color-primary);
}
:deep(.el-menu-item) {
  padding-left: calc(
    var(--el-menu-base-level-padding) + var(--el-menu-level) * var(--el-menu-level-padding)
  );
}
:deep(.el-menu--collapse) {
  width: 100%;
}
:deep(.el-menu--collapse .el-sub-menu.is-active .el-sub-menu__title) {
  color: var(--el-color-white);
  background-color: var(--el-color-primary);
}

.footer {
  height: 30px;
  line-height: 30px;
  color: var(--el-text-color-secondary);
  font-size: $font-size-medium;
  text-align: center;
}
</style>
