<!--
 * @Author: Xujianchen
 * @Date: 2026-03-11 14:05:52
 * @LastEditTime: 2026-04-01 22:02:48
 * @LastEditors: Xujianchen
 * @Description: 侧边栏-结构
-->
<template>
  <sidebar-content :visible="isShow" title="结构">
    <div class="content-list">
      <div
        v-for="item in structureList"
        :key="item.value"
        class="content-item"
        @click="toggleLayout(item.value)"
      >
        <div class="content-item__img">
          <img :src="item.imgSrc" :alt="item.name" />
        </div>
        <div class="content-item__name">{{ item.name }}</div>
      </div>
    </div>
  </sidebar-content>
</template>

<script setup lang="ts">
import { layoutList } from 'simple-mind-map/src/constants/constant.js'
import { manualSave } from '@/components/mind-map/utils/data'
import { useSidebar } from '@/components/mind-map/hooks/useSidebar'
import SidebarContent from '@/components/mind-map/components/sidebar/content/index.vue'

const { isShow } = useSidebar('structure')

const mindMap = inject('mindMap') as any

const generateLayoutList = () => {
  const imageMap = Object.entries(imageModules).reduce(
    (acc, [path, url]) => {
      const fileName = path.split('/').pop()?.replace('.png', '')
      if (fileName) {
        acc[fileName] = url as string
      }
      return acc
    },
    {} as Record<string, string>
  )

  return layoutList
    .map((item: any) => ({
      ...item,
      imgSrc: imageMap[item.value],
    }))
    .filter((item: any) => item.imgSrc)
}

const toggleLayout = (layoutName: string) => {
  mindMap.value.setLayout(layoutName)
  manualSave({ layout: layoutName })
}

const imageModules = import.meta.glob<string>(
  '../../../../../../assets/mind-map/images/structures/*.png',
  { eager: true, import: 'default' }
)
const structureList = generateLayoutList()
</script>

<style scoped lang="scss">
@use '../../../../styles/sidebar-content.scss';

:deep(.sidebar-content__body) {
  padding: 0 !important;
}
</style>
