<template>
  <div class="tabs-view flex">
    <el-tabs
      :model-value="$route.fullPath"
      type="card"
      @tab-click="(item) => router.push(item.props.name)"
    >
      <template #add-icon> 1111111111111 </template>
      <el-tab-pane v-for="item in tabsList" :key="item.name" :name="item.fullPath">
        <template #label>
          <menu-icon :meta="{ icon: item.icon, iconType: item.iconType }" class="label-icon" />
          <span class="tab-label-text">{{ item.title }}</span>
          <icon
            v-show="item.close && $route.fullPath === item.fullPath"
            name="Close"
            size="14"
            :style="{ 'margin-left': '5px' }"
            @click="closeTab(route.fullPath)"
          />
        </template>
      </el-tab-pane>
    </el-tabs>
    <el-dropdown trigger="click" @command="handleCommand">
      <div class="tab-more-action flex">
        <icon name="CaretBottom" />
      </div>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item icon="Refresh" command="refresh">刷新</el-dropdown-item>
          <el-dropdown-item divided icon="FullScreen" command="toggleFullScreen"
            >全屏</el-dropdown-item
          >
          <el-dropdown-item icon="Remove" command="closeTab">关闭当前</el-dropdown-item>
          <el-dropdown-item icon="DArrowLeft" command="closeLeftTabs">关闭左侧</el-dropdown-item>
          <el-dropdown-item icon="DArrowRight" command="closeRightTabs">关闭右侧</el-dropdown-item>
          <el-dropdown-item icon="CircleClose" command="closeOtherTabs">关闭其他</el-dropdown-item>
          <el-dropdown-item icon="Delete" command="closeAllTabs">关闭全部</el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </div>
</template>

<script setup>
import { toggleFullScreen } from '@/utils/utils'
import useTabsViewStore from '@/store/tabs-view'
import useKeepAliveStore from '@/store/keep-alive'

const Icon = defineAsyncComponent(() => import('@/components/icon'))
const MenuIcon = defineAsyncComponent(() => import('./menu-icon'))

const route = useRoute()
const router = useRouter()
const tabsViewStore = useTabsViewStore()
const keepAliveStore = useKeepAliveStore()

const tabsList = computed(() => tabsViewStore.tabsList)

onMounted(() => initTabs())

watch(
  () => route.fullPath,
  () => {
    const meta = route.meta
    if (meta?.fullPage || meta?.type === 'link') return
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

function closeCurrentTab() {
  if (route.meta?.isAffix) return
  tabsViewStore.closeTab(route.fullPath)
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
// EXPLAIN: 不放在fix-layout.scss中是为了不影响其他地方的使用
:deep(.el-dropdown) {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  justify-content: center;
}
:deep(.el-tabs) {
  width: 100%;
  .el-tabs__nav-wrap {
    width: calc(100% - $space-medium-s * 2);
  }
  .el-tabs__nav-prev,
  .el-tabs__nav-next {
    line-height: 36px;
  }
}

.tabs-view {
  width: 100%;
  position: relative;
  border-bottom: 1px solid #e4e7ed;
  justify-content: space-between;
}
.tab-label-icon {
  margin-right: calc($space-small-s / 2);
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
</style>
