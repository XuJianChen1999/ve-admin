<template>
  <el-container>
    <aside-bar :menus="menuList" />
    <el-container style="display: flex; flex-direction: column">
      <header-bar />
      <el-main class="main-box">
        <router-view v-slot="{ Component, route }">
          <transition :name="globalConfig.transitionName" mode="out-in">
            <keep-alive :include="keepAliveList">
              <component
                :is="createComponentWrapper(Component, route)"
                v-if="isShowRoute"
                :key="route.fullPath"
              />
            </keep-alive>
          </transition>
        </router-view>
        <iframe-view />
      </el-main>
      <footer v-show="globalConfig.isShowFooter" class="footer">
        xxx版权所有
      </footer>
    </el-container>
  </el-container>
</template>

<script setup>
import { filterUrl } from '@/router/helper/utils'
import { isMobileDev } from '@/utils/regexp'
import useConfigStore from '@/store/modules/config'
import useKeepAliveStore from '@/store/modules/keep-alive'
import useAuthStore from '@/store/modules/auth'
import HeaderBar from './header'
import AsideBar from './aside'
import IframeView from './components/iframe'

const configStore = useConfigStore()
const keepAliveStore = useKeepAliveStore()
const authStore = useAuthStore()

const globalConfig = computed(() => configStore.globalConfig)
const keepAliveList = computed(() => keepAliveStore.keepAliveList)
const isShowRoute = computed(() => keepAliveStore.isShowRoute)
const menuList = computed(() => filterUrl(authStore.menuList))

const wrapperMap = new Map()

onMounted(() => {
  isMobileDevice()
  window.addEventListener('resize', isMobileDevice)
})

onUnmounted(() => window.removeEventListener('resize', isMobileDevice))

function isMobileDevice() {
  const isMobile = isMobileDev()
  configStore.setIsMobile(isMobile)
  configStore.setConfig(
    'isCollapse',
    document.body.clientWidth <= 900 || isMobile,
  )
}

// FIXME: 详情页keep-alive问题
function createComponentWrapper(component, route) {
  if (!component) return
  const wrapperName = route.fullPath
  let wrapper = wrapperMap.get(wrapperName)
  if (!wrapper) {
    wrapper = { name: wrapperName, render: () => h(component) }
    wrapperMap.set(wrapperName, wrapper)
  }
  return h(wrapper)
}

provide('globalConfig', globalConfig)
provide(
  'isMobile',
  computed(() => configStore.isMobile),
)
</script>

<style lang="scss" scoped>
/* aside */
:deep(.el-aside) {
  position: relative;
  height: 100%;
  transition: width 0.5s;
  -webkit-transition: width 0.5s;
  -moz-transition: width 0.5s;
  // FIXME: 欧朋浏览器下需兼容
  -o-transition: width 0.5s;
  -ms-transition: width 0.5s;
  background-color: var(--el-bg-color) !important;
  box-shadow: 0 0 18px 0 var(--el-color-primary-light-9);
  z-index: inherit;
}

/* scrollbar */
:deep(.el-aside > .el-scrollbar) {
  height: calc(100% - 90px);
  padding-top: $space-small-s;
}

:deep(.el-dropdown) {
  font-size: $font-size-medium-x;
}

.footer {
  height: 30px;
  line-height: 30px;
  color: var(--el-text-color-secondary);
  font-size: $font-size-medium;
  text-align: center;
}
</style>
