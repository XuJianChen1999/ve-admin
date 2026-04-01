<!--
 * @Author: Xujianchen
 * @Date: 2026-03-10 14:31:01
 * @LastEditTime: 2026-04-01 22:02:52
 * @LastEditors: Xujianchen
 * @Description: 侧边栏-主题
-->
<template>
  <sidebar-content :visible="isShow" title="主题">
    <div class="content">
      <el-segmented v-model="active" :options="themeGroupList" block />
      <div class="content-list">
        <div
          v-for="item in currentList"
          :key="item.value"
          class="content-item"
          @click="toggleTheme(item.value, mindMap)"
        >
          <div class="content-item__img">
            <img :src="item.imgSrc" :alt="item.name" />
          </div>
          <div class="content-item__name">{{ item.name }}</div>
        </div>
      </div>
    </div>
  </sidebar-content>
</template>

<script setup lang="ts">
import { useSidebar } from '@/components/mind-map/hooks/useSidebar'
import { useMindMapTheme } from '@/components/mind-map/hooks/useMindMapTheme'
import SidebarContent from '@/components/mind-map/components/sidebar/content/index.vue'

const mindMap = inject('mindMap') as any

const { isShow } = useSidebar('theme')
const {
  active,
  themeGroupList,
  currentList,
  toggleTheme,
  toggleMindMapDarkMode,
  initMindMapTheme,
  updateCurrentTheme,
} = useMindMapTheme()

const handleViewThemeChange = () => {
  const mindMapInstance = mindMap.value
  updateCurrentTheme(mindMapInstance.getTheme())
  toggleMindMapDarkMode(mindMapInstance)
}

onMounted(async () => {
  await initMindMapTheme()

  const mindMapInstance = mindMap.value
  updateCurrentTheme(mindMapInstance.getTheme())
  toggleMindMapDarkMode(mindMapInstance)
  mindMapInstance.on('view_theme_change', handleViewThemeChange)
})
onBeforeUnmount(() => {
  const mindMapInstance = mindMap.value
  mindMapInstance?.off('view_theme_change', handleViewThemeChange)
})
</script>

<style scoped lang="scss">
@use '../../../../styles/sidebar-content.scss';

:deep(.el-segmented) {
  margin: 20px 20px 0 20px;
}
:deep(.sidebar-content__body) {
  padding: 0 !important;
}
</style>
