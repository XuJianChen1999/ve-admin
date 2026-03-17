<!--
 * @Author: Xujianchen
 * @Date: 2026-03-04 16:05:37
 * @LastEditTime: 2026-03-17 16:21:04
 * @LastEditors: Xujianchen
 * @Description: 思维导图
-->
<template>
  <div
    v-loading="!isMounted"
    :class="['mind-map', { 'mind-map__dark': isDark }]"
    :style="{ height }"
  >
    <toolbar v-if="isMounted" />
    <div ref="containerRef" class="mind-map__container"></div>

    <template v-if="isMounted">
      <context-menu />
      <sidebar-trigger />
      <sidebar-base-style />
      <sidebar-node-style />
      <sidebar-theme />
      <sidebar-structure />
      <sidebar-outline />
      <sidebar-setting />
      <sidebar-shortcut-key />
    </template>
  </div>
</template>

<script setup lang="ts">
import { getData } from '@/components/mind-map/utils/data'
import bus from '@/utils/bus'
import useMindMap from '@/components/mind-map/hooks/useMindMap'
import useMindMapTheme from '@/components/mind-map/hooks/useMindMapTheme'
import Toolbar from '@/components/mind-map/components/toolbar/index.vue'
import ContextMenu from '@/components/mind-map/components/base/context-menu.vue'
import SidebarTrigger from '@/components/mind-map/components/sidebar/trigger.vue'
import SidebarBaseStyle from '@/components/mind-map/components/sidebar/content/components/base-style.vue'
import SidebarNodeStyle from '@/components/mind-map/components/sidebar/content/components/node-style.vue'
import SidebarTheme from '@/components/mind-map/components/sidebar/content/components/theme.vue'
import SidebarStructure from '@/components/mind-map/components/sidebar/content/components/structure.vue'
import SidebarOutline from '@/components/mind-map/components/sidebar/content/components/outline.vue'
import SidebarSetting from '@/components/mind-map/components/sidebar/content/components/setting.vue'
import SidebarShortcutKey from '@/components/mind-map/components/sidebar/content/components/shortcut-key.vue'

const mindMapData = defineModel<any>('mindMapData', { default: () => ({}) })
withDefaults(
  defineProps<{
    height?: number | string
  }>(),
  {
    height: '100%',
  }
)

const route = useRoute()
const containerRef = useTemplateRef<HTMLDivElement>('containerRef')
const { isDark } = useMindMapTheme()
const { mindMap, isMounted, initMindMap, registerBus, destroyBus, execCommand, getMindMap } =
  useMindMap()

const getMindMapData = () => {
  const data = getData()

  mindMapData.value = data
  return data
}

onMounted(async () => {
  getMindMapData()
  await initMindMap(containerRef, route)
  registerBus()
  bus.on('updateMindMapData', (data: any) => {
    mindMapData.value = data
  })
})

onBeforeUnmount(() => {
  destroyBus()
  bus.off('updateMindMapData')
})

provide('mindMap', mindMap)
provide('mindMapData', mindMapData)
provide('execCommand', execCommand)
provide('getMindMap', getMindMap)
</script>

<style scoped lang="scss">
@use './dark.scss';

.mind-map {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: var(--el-border-radius-base);
  overflow: hidden;
  &__container {
    width: 100%;
    height: 100%;
    background-color: var(--app-bg-white) !important;
    border-radius: var(--el-border-radius-base);
  }
}

html.dark {
  .mind-map__container {
    background-color: var(--el-bg-color-overlay) !important;
  }
}
</style>
