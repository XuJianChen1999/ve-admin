<template>
  <div class="tabs-view flex">
    <el-tabs
      :model-value="$route.fullPath"
      type="card"
      @tab-click="(item) => router.push(item.props.name)"
    >
      <template #add-icon>
        <icon name="Select" />
      </template>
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

const active = ref(route.fullPath)

onMounted(() => initTabs())

watch(
  () => route.fullPath,
  () => {
    if (route.meta?.fullPage) return
    active.value = route.fullPath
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
  console.log(tmpRoute)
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
  // console.log(item)
  tabsViewStore.addTabs(item)
}
</script>

<style lang="scss" scoped>
.tabs-view {
  position: relative;
  border-bottom: 1px solid #e4e7ed;
  justify-content: space-between;
}
.tab-label-icon {
  margin-right: calc($space-small-s / 2);
}
.tab-more-action {
  justify-content: center;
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
