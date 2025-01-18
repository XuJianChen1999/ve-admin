<template>
  <div class="tabs-view flex">
    <el-tabs
      :model-value="$route.fullPath"
      type="card"
      @tab-click="(item) => router.push(item.props.name)"
      @tab-remove="closeCurrentTab"
    >
      <el-tab-pane
        v-for="item in tabsList"
        :key="item.name"
        :name="item.fullPath"
        :closable="!item.isAffix"
      >
        <template #label>
          <icon v-show="item.icon" :name="item.icon" :type="item?.iconType" />
          <span class="tab-label-text">{{ item.title }}</span>
          <!-- <icon
            v-if="!item.isAffix"
            name="Close"
            class="tab-close"
            :size="12"
            @click="tabsViewStore.closeTab(item.fullPath)"
          /> -->
        </template>
      </el-tab-pane>
    </el-tabs>
    <el-dropdown trigger="click" @command="handleCommand">
      <div class="tab-more-action flex">
        <icon name="CaretBottom" />
      </div>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item icon="Refresh" command="refresh"
            >刷新</el-dropdown-item
          >
          <el-dropdown-item icon="FullScreen" command="toggleFullScreen" divided
            >全屏</el-dropdown-item
          >
          <el-dropdown-item
            icon="FullScreen"
            command="toggleContentFullScreen"
            >{{
              globalConfig.contentFullScreen ? '退出内容区全屏' : '内容区全屏'
            }}</el-dropdown-item
          >
          <el-dropdown-item icon="Remove" command="closeTab" divided
            >关闭当前</el-dropdown-item
          >
          <el-dropdown-item icon="DArrowLeft" command="closeLeftTabs"
            >关闭左侧</el-dropdown-item
          >
          <el-dropdown-item icon="DArrowRight" command="closeRightTabs"
            >关闭右侧</el-dropdown-item
          >
          <el-dropdown-item icon="CircleClose" command="closeOtherTabs"
            >关闭其他</el-dropdown-item
          >
          <el-dropdown-item icon="Delete" command="closeAllTabs"
            >关闭全部</el-dropdown-item
          >
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </div>
</template>

<script setup>
import { toggleFullScreen } from '@/utils/utils'
import { SPECIAL_ROUTE_TYPE, REDIRECT_HOME_PATH } from '@/const/router'
import useTabsViewStore from '@/store/modules/tabs-view'
import useKeepAliveStore from '@/store/modules/keep-alive'
import useConfigStore from '@/store/modules/config'

const route = useRoute()
const router = useRouter()
const tabsViewStore = useTabsViewStore()
const keepAliveStore = useKeepAliveStore()
const configStore = useConfigStore()

const tabsList = computed(() => tabsViewStore.tabsList)
const globalConfig = computed(() => configStore.globalConfig)

onMounted(() => initTabs())

watch(
  () => route.fullPath,
  () => {
    const meta = route.meta
    if (meta?.fullPage || meta?.type === SPECIAL_ROUTE_TYPE.LINK) return
    addTabView(route)
  },
  { immediate: true },
)

function initTabs() {
  tabsList.value.forEach((item) => {
    if (item.isAffix && !item?.hidden && !item?.fullPage) {
      addTabView(item)
    }
  })
}

function handleCommand(key) {
  const fullPath = route.fullPath
  const commands = {
    toggleFullScreen,
    refresh,
    closeCurrentTab,
    closeLeftTabs: () => tabsViewStore.closeLeftRightTabs(fullPath, 'left'),
    closeRightTabs: () => tabsViewStore.closeLeftRightTabs(fullPath, 'right'),
    closeOtherTabs: () => tabsViewStore.closeOtherTabs(fullPath),
    closeAllTabs,
    toggleContentFullScreen: () =>
      configStore.setConfig(
        'contentFullScreen',
        !globalConfig.value.contentFullScreen,
      ),
  }

  const command = commands[key]
  command && command()
}

function refresh() {
  setTimeout(async () => {
    route.meta?.isKeepAlive && keepAliveStore.removeKeepAlive(route.name)
    keepAliveStore.setRouteShow(false)
    await nextTick()
    route.meta?.isKeepAlive && keepAliveStore.addKeepAlive(route.name)
    keepAliveStore.setRouteShow(true)
  }, 0)
}

function closeCurrentTab(fullPath) {
  if (route.meta?.isAffix) return
  tabsViewStore.closeTab(fullPath, fullPath === route.fullPath)
}

async function closeAllTabs() {
  await tabsViewStore.closeAllTabs()
  const tabs = tabsList.value
  const path = tabs.length ? tabs[0].fullPath : REDIRECT_HOME_PATH
  router.push(path)
}

function addTabView(tmpRoute) {
  const item = {
    icon: tmpRoute?.meta?.icon || null,
    iconType: tmpRoute?.meta?.iconType,
    title: tmpRoute.meta?.title,
    fullPath: tmpRoute.fullPath,
    path: tmpRoute.path,
    name: tmpRoute.name,
    close: !tmpRoute?.meta?.isAffix,
    hidden: tmpRoute?.meta?.hidden,
    fullPage: tmpRoute?.meta?.fullPage,
    isAffix: tmpRoute?.meta?.isAffix || false,
    isKeepAlive: tmpRoute?.meta?.isKeepAlive || false,
  }
  tabsViewStore.addTabs(item)
}
</script>

<style lang="scss" scoped>
:deep(.el-tabs__header) {
  margin-bottom: 0;
  padding: 0 $space-small-s;
}

:deep(.el-tabs--card > .el-tabs__header) {
  display: flex;
  align-items: flex-end;
  border-bottom: none !important;
  margin-bottom: 1px;
}

:deep(.el-tabs--card > .el-tabs__header .el-tabs__nav) {
  border: none;
}

:deep(.el-tabs--card > .el-tabs__header .el-tabs__item.is-active) {
  border: 1px solid var(--el-color-primary);
  border-bottom: none;
  background-color: var(--el-color-primary);
  color: var(--el-color-white);

  &:hover {
    background-color: var(--el-color-primary);
    color: var(--el-color-white);
    border: 1px solid var(--el-color-primary);
    border-bottom: none;
  }
}

:deep(.el-tabs--card > .el-tabs__header .el-tabs__item) {
  border-left: none;
  transition: none;
  height: 34px;
  line-height: 34px;
  font-size: $font-size-small;
  border-top-left-radius: 6px;
  border-top-right-radius: 6px;
  background-color: var(--el-fill-color-lighter);
  border: 1px solid var(--el-border-color);
  border-bottom: none;
  color: var(--el-text-color-secondary);
  margin-right: 8px;
  padding: 0 $space-small-s;
  transition:
    background-color 0.3s,
    border 0.3s,
    color 0.3s;

  &:last-child {
    margin-right: 4px;
  }

  &:hover {
    background-color: var(--el-color-primary-light-9);
    color: var(--el-color-primary);
    border: 1px solid var(--el-color-primary);
    border-bottom: none;
  }
}

:deep(.el-tabs--top.el-tabs--card > .el-tabs__header .el-tabs__item) {
  &:last-child {
    padding-right: $space-small-s;
  }
  &:nth-child(2) {
    padding-left: $space-small-s;
  }
  &.is-active.is-closable {
    padding: 0 $space-small-s;
  }
  &.is-closable:hover {
    padding: 0 $space-small-s;
  }
}

:deep(.el-dropdown) {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  justify-content: center;
}

:deep(.el-tabs) {
  width: 100%;

  .el-tabs__nav-scroll {
    width: calc(100% - $space-medium-s * 2);
  }

  .el-tabs__nav-prev,
  .el-tabs__nav-next {
    line-height: 34px;
  }

  .el-tabs__nav-next {
    right: 34px;
  }
}

.tabs-view {
  width: 100%;
  position: relative;
  border-bottom: 1px solid var(--el-border-color);
  justify-content: space-between;
}

.tab-more-action {
  cursor: pointer;
  height: 40px;
  padding: 0 $space-small-s;
  border-left: 1px solid var(--el-border-color-light);
  transition: all 0.3s;

  &:hover {
    background-color: var(--el-color-info-light-9);
  }
}

.tab-label-text {
  margin: 0 5px;
}

.tab-close {
  margin-left: 5px;
}
</style>
