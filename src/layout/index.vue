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
import { getDynamicMenus, filterUrl } from '@/router/utils'
import { isMobileDev } from '@/utils/regexp'
import useConfigStore from '@/store/config'
import useKeepAliveStore from '@/store/keep-alive'
import HeaderBar from './header'
import AsideBar from './aside'
import IframeView from './components/iframe'

const configStore = useConfigStore()
const keepAliveStore = useKeepAliveStore()

const globalConfig = computed(() => configStore.globalConfig)
const keepAliveList = computed(() => keepAliveStore.keepAliveList)
const isShowRoute = computed(() => keepAliveStore.isShowRoute)

const menuList = ref([])
const wrapperMap = new Map()

onMounted(() => {
  getAsideMenus()
  isMobileDevice()
  console.log(globalConfig.value)
  window.addEventListener('resize', isMobileDevice)
})

onUnmounted(() => window.removeEventListener('resize', isMobileDevice))

async function getAsideMenus() {
  const menus = await getDynamicMenus()
  const filterMenus = filterUrl(menus)
  menuList.value = filterMenus

  return filterMenus
}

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
