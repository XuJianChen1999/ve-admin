<!--
 * @Author: Xujianchen
 * @Date: 2026-03-09 10:30:01
 * @LastEditTime: 2026-03-11 16:40:03
 * @LastEditors: Xujianchen
 * @Description: 
-->
<template>
  <div :class="['sidebar-content', { show: visible }]" :style="{ zIndex }" @click.stop>
    <div class="sidebar-content__header flex">
      <slot name="header">
        <span v-if="title">{{ title }}</span>
        <div class="icon-box">
          <icon class="close" name="close" @click="handleCloseSidebar" />
        </div>
      </slot>
    </div>
    <el-scrollbar>
      <div ref="contentEl" class="sidebar-content__body">
        <slot></slot>
      </div>
    </el-scrollbar>
  </div>
</template>

<script setup lang="ts">
import useMindMapStore from '@/stores/modules/mind-map'
import bus from '@/utils/bus'

const props = defineProps<{
  title?: string
  visible?: boolean
}>()

const mindMapStore = useMindMapStore()
const contentEl = useTemplateRef<HTMLDivElement>('contentEl')

const zIndex = ref<number>(0)

watch(
  () => props.visible,
  (val, oldVal) => {
    if (val && !oldVal) {
      zIndex.value = mindMapStore.getZIndex()
    }
  }
)

const handleCloseSidebar = () => {
  mindMapStore.setActiveSidebar('')
}

const getContentEl = () => {
  return contentEl.value
}

onMounted(() => bus.on('closeSideBar', handleCloseSidebar))
onBeforeUnmount(() => bus.off('closeSideBar', handleCloseSidebar))

defineExpose({
  getContentEl,
  handleCloseSidebar,
})
</script>

<style scoped lang="scss">
.sidebar-content {
  position: fixed;
  right: -300px;
  top: 110px;
  bottom: 0;
  width: 300px;
  height: 85vh;
  z-index: 19;
  background-color: var(--app-bg-white);
  box-shadow: var(--app-box-shadow);
  display: flex;
  flex-direction: column;
  transition: all 0.3s;
  border-top-left-radius: var(--el-border-radius-base);
  border-bottom-left-radius: var(--el-border-radius-base);
  &.show {
    right: 0;
  }
  &__header {
    position: relative;
    width: 100%;
    height: 44px;
    border-bottom: 1px solid var(--el-border-color);
    justify-content: center;
    flex-grow: 0;
    flex-shrink: 0;
    .icon-box {
      position: absolute;
      right: 8px;
    }
  }
  &__body {
    height: 100%;
    padding: 20px;
    overflow-x: hidden;
  }
}
</style>
