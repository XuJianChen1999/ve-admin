<!--
 * @Author: Xujianchen
 * @Date: 2026-03-04 16:05:37
 * @LastEditTime: 2026-04-01 22:02:58
 * @LastEditors: Xujianchen
 * @Description: 思维导图
-->
<template>
  <div
    v-loading="!isMounted"
    :class="['mind-map', { 'mind-map__dark': isDark }]"
    :style="{ height, ...customStyle }"
  >
    <div ref="containerRef" class="mind-map__container"></div>
    <template v-if="isMounted">
      <toolbar />
      <context-menu />
      <RenderSidebar />
    </template>
  </div>
</template>

<script setup lang="ts">
import type { CSSProperties } from 'vue'
import { getData } from '@/components/mind-map/utils/data'
import { RenderSidebar } from '@/components/mind-map/components/sidebar/render'
import { useMindMap } from '@/components/mind-map/hooks/useMindMap'
import { useMindMapTheme } from '@/components/mind-map/hooks/useMindMapTheme'
import bus from '@/utils/bus'
import Toolbar from '@/components/mind-map/components/toolbar/index.vue'
import ContextMenu from '@/components/mind-map/components/base/context-menu.vue'

const mindMapData = defineModel<any>('mindMapData', { default: () => ({}) })
withDefaults(
  defineProps<{
    height?: number | string
    customStyle?: CSSProperties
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
@use './styles/dark.scss';

.mind-map {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: var(--el-border-radius-base);
  overflow: hidden;
  &__container {
    width: 100%;
    height: 100%;
    background-color: var(--app-bg-white);
    border-radius: var(--el-border-radius-base);
  }
}

html.dark {
  .mind-map__container {
    background-color: var(--el-bg-color-overlay) !important;
  }
}
</style>
