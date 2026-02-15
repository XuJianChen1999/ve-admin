<template>
  <div class="tabs-view flex">
    <el-tabs
      :model-value="$route.fullPath"
      type="card"
      @tab-click="(item: TabsPaneContext) => router.push(item.props.name as string)"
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
          <span class="tabs-view__label">{{ item.title }}</span>
        </template>
      </el-tab-pane>
    </el-tabs>
    <el-dropdown trigger="click" @command="handleCommand">
      <div class="tabs-view__action flex">
        <icon name="CaretBottom" />
      </div>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item :icon="renderIcon({ name: 'refresh' })" command="refresh">{{
            $t('common.refresh')
          }}</el-dropdown-item>
          <el-dropdown-item command="toggle" divided>
            <template #icon>
              <icon :name="isFullscreen ? 'fullscreen-exit' : 'fullscreen'" size="16" svg />
            </template>
            {{ $t('common.fullscreen') }}
          </el-dropdown-item>
          <el-dropdown-item
            :icon="renderIcon({ name: 'FullScreen' })"
            command="toggleContentFullScreen"
          >
            <template #icon>
              <icon
                :name="globalConfig.contentFullScreen ? 'fullscreen-exit' : 'fullscreen'"
                size="16"
                svg
              />
            </template>
            {{
              globalConfig.contentFullScreen
                ? $t('layouts.contentExitFullscreen')
                : $t('layouts.contentFullscreen')
            }}</el-dropdown-item
          >
          <el-dropdown-item
            :icon="
              renderIcon({
                name: 'pushpin',
                type: IconTypeMap.Svg,
              })
            "
            command="pinCurrent"
            :disabled="current?.name === REDIRECT_HOME_NAME"
            divided
          >
            {{ current?.isAffix ? $t('layouts.unPinCurrent') : $t('layouts.pinCurrent') }}
          </el-dropdown-item>
          <el-dropdown-item :icon="renderIcon({ name: 'remove' })" command="closeTab">{{
            $t('layouts.closeCurrent')
          }}</el-dropdown-item>
          <el-dropdown-item :icon="renderIcon({ name: 'd-arrow-left' })" command="closeLeftTabs">{{
            $t('layouts.closeLeft')
          }}</el-dropdown-item>
          <el-dropdown-item
            :icon="renderIcon({ name: 'd-arrow-right' })"
            command="closeRightTabs"
            >{{ $t('layouts.closeRight') }}</el-dropdown-item
          >
          <el-dropdown-item :icon="renderIcon({ name: 'CircleClose' })" command="closeOtherTabs">{{
            $t('layouts.closeOther')
          }}</el-dropdown-item>
          <el-dropdown-item
            class="dropdown-item__danger"
            :icon="renderIcon({ name: 'Delete' })"
            command="closeAllTabs"
            >{{ $t('layouts.closeAll') }}</el-dropdown-item
          >
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </div>
</template>

<script setup lang="ts">
import type { TabsPaneContext } from 'element-plus'
import type { TabViewItem } from '@/stores/types/tabs-view'
import { IconTypeMap, SupportLanguages } from '@/constant'
import { REDIRECT_HOME_NAME } from '@/constant/router'
import { ExternalRouteType } from '@/router/types'
import { useFullscreen } from '@vueuse/core'
<<<<<<< HEAD
import { renderIcon } from '@/app/render'
=======
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
import useBProgress from '@/hooks/useBProgress'
import useTabsViewStore from '@/stores/modules/tabs-view'
import useKeepAliveStore from '@/stores/modules/keep-alive'
import useConfigStore from '@/stores/modules/config'

type CommandKey =
  | 'toggle'
  | 'refresh'
  | 'closeCurrentTab'
  | 'closeLeftTabs'
  | 'closeRightTabs'
  | 'closeOtherTabs'
  | 'closeAllTabs'
  | 'toggleContentFullScreen'
  | 'pinCurrent'

const route = useRoute()
const router = useRouter()
const tabsViewStore = useTabsViewStore()
const keepAliveStore = useKeepAliveStore()
const configStore = useConfigStore()
const bp = useBProgress()
const { isFullscreen, toggle } = useFullscreen()

const tabsList = computed(() => tabsViewStore.tabsViewList)
const current = computed(() => tabsList.value.find((item) => item.fullPath === route.fullPath))
const globalConfig = computed(() => configStore.config)

onMounted(() => initTabsView())

const initTabsView = () => {
  tabsList.value.forEach((item) => {
    if (!item?.hidden && !item?.fullPage) {
      addTabView(item)
    }
  })
}

const handleCommand = (key: string) => {
  const fullPath = route.fullPath
  const commands: Record<CommandKey, () => void> = {
    toggle,
    refresh,
    pinCurrent,
    closeCurrentTab: () => closeCurrentTab(fullPath),
    closeLeftTabs: () => tabsViewStore.closeLeftRightTabs(fullPath, 'left'),
    closeRightTabs: () => tabsViewStore.closeLeftRightTabs(fullPath, 'right'),
    closeOtherTabs: () => tabsViewStore.closeOtherTabs(fullPath),
    closeAllTabs,
    toggleContentFullScreen: () =>
      configStore.setConfig('contentFullScreen', !globalConfig.value.contentFullScreen),
  }

  commands[key as CommandKey]?.()
}

const refresh = async () => {
  const { name, meta } = route
  const hasKeepAlive = meta?.isKeepAlive
  if (hasKeepAlive) {
    await keepAliveStore.removeKeepAlive(name as string)
  }

  await keepAliveStore.setRouteShow(false)
  await nextTick()

  if (hasKeepAlive) {
    await keepAliveStore.addKeepAlive(name as string)
  }
  bp.start()
  await keepAliveStore.setRouteShow(true)
  bp.done()
<<<<<<< HEAD
}

const pinCurrent = () => {
  const current = tabsList.value.find((item) => item.fullPath === route.fullPath)
  if (current) {
    current.isAffix = !current.isAffix
    tabsViewStore.updateTabs(current)
  }
  console.log(tabsList.value)
=======
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
}

const closeCurrentTab = (fullPath: string) => {
  if (route.meta?.isAffix) return
  tabsViewStore.closeTab(fullPath, fullPath === route.fullPath)
}

const closeAllTabs = async () => {
  await tabsViewStore.closeAllTabs()
  const tabs = tabsList.value
  const path = tabs.length ? tabs[0]!.fullPath : `/${REDIRECT_HOME_NAME}`
  router.push(path)
}

const addTabView = (tmpRoute: TabViewItem) => {
  const item = {
    icon: tmpRoute?.meta?.icon || null,
    iconType: tmpRoute?.meta?.iconType,
    title: (globalConfig.value.lang === SupportLanguages.Zh
      ? tmpRoute.meta?.title
      : tmpRoute.meta?.titleEn) as string,
    fullPath: tmpRoute.fullPath,
    path: tmpRoute.path,
    name: tmpRoute.name,
    closeable: !tmpRoute?.meta?.isAffix,
    hidden: tmpRoute?.meta?.hidden,
    fullPage: tmpRoute?.meta?.fullPage,
    isAffix: tmpRoute?.meta?.isAffix || tmpRoute.path === `/${REDIRECT_HOME_NAME}`,
    isKeepAlive: tmpRoute?.meta?.isKeepAlive || false,
  }
  tabsViewStore.addTabs(item)
}

watch(
  () => route.fullPath,
  () => {
    const meta = route.meta
    if (meta?.fullPage || meta?.type === ExternalRouteType.Link) return
    addTabView(route as unknown as TabViewItem)
  },
  { immediate: true }
)
</script>

<style lang="scss" scoped>
@use './fix.scss';

.tabs-view {
  width: 100%;
  position: relative;
  border-bottom: 1px solid var(--el-border-color);
  justify-content: space-between;
  &__label {
    margin: 0 5px;
  }
  &__action {
    cursor: pointer;
    height: 100%;
    padding: 0 10px;
    border-left: 1px solid var(--el-border-color-light);
    transition: all 0.3s;

    &:hover {
      background-color: var(--el-color-info-light-9);
    }
  }
}
</style>
