<!--
 * @Author: Xujianchen
 * @Date: 2026-03-09 09:23:34
 * @LastEditTime: 2026-03-11 09:41:51
 * @LastEditors: Xujianchen
 * @Description: 侧边栏触发
-->
<template>
  <div
    v-if="!localConfig.isZenMode"
    :class="[
      'sidebar-trigger',
      { 'has-active': triggerBtnVisible && activeSidebar, show: !triggerBtnVisible },
    ]"
    @click.stop
  >
    <div
      :class="['sidebar-trigger__btn', 'flex', { hide: !triggerBtnVisible }]"
      @click="triggerBtnVisible = !triggerBtnVisible"
    >
      <icon :name="triggerBtnVisible ? 'right' : 'left'" svg />
    </div>
    <div :class="['sidebar-trigger__list', { hide: !triggerBtnVisible }]">
      <div
        v-for="item in sidebarTriggerList"
        :key="item.value"
        :class="['sidebar-trigger__item', 'flex', { active: activeSidebar === item.value }]"
        @click="triggerSidebar(item)"
      >
        <icon :name="item.icon" svg size="18" />
        <span>{{ item.label }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useMindMapStore } from '@/stores/modules/mind-map'

const mindMapStore = useMindMapStore()

const activeSidebar = computed(() => mindMapStore.activeSidebar)
const localConfig = computed(() => mindMapStore.localConfig)

const triggerBtnVisible = ref<boolean>(true)
const sidebarTriggerList = [
  { label: '节点样式', value: 'nodeStyle', icon: 'share-alt' },
  { label: '基础样式', value: 'baseStyle', icon: 'style' },
  { label: '主题', value: 'theme', icon: 'skin' },
  { label: '结构', value: 'structure', icon: 'apartment' },
  { label: '大纲', value: 'outline', icon: 'outline' },
  { label: '快捷键', value: 'shortcutKey', icon: 'shortcut' },
  { label: '设置', value: 'setting', icon: 'setting' },
]

const triggerSidebar = (item: any) => {
  mindMapStore.setActiveSidebar(item.value)
}
</script>

<style scoped lang="scss">
:deep(.sidebar-trigger__btn) {
  .svg-icon {
    color: var(--app-bg-white) !important;
  }
}

.sidebar-trigger {
  position: absolute;
  right: 0;
  margin-top: 110px;
  transition: all 0.3s;
  top: 25%;
  transform: translateY(-50%);
  &.show {
    right: -68px; // list宽度 + btn左偏移量
  }
  &.has-active {
    right: 285px;
    .sidebar-trigger__list {
      border-radius: var(--el-border-radius-base) !important;
    }
  }
  &__btn {
    position: absolute;
    left: -6px;
    width: 35px;
    height: 60px;
    background-color: var(--el-color-primary);
    top: 50%;
    transform: translateY(-50%);
    cursor: pointer;
    transition: left 0.1s linear;
    z-index: 0;
    border-top-left-radius: 10px;
    border-bottom-left-radius: 10px;
    padding-left: var(--app-spacing-small);
    &.hide {
      left: -8px;
      span {
        transform: rotateZ(180deg);
      }
    }
    &:hover {
      left: -24px;
    }
  }
  &__list {
    position: relative;
    width: 60px;
    padding: var(--app-spacing-small);
    background-color: var(--app-bg-white);
    box-shadow: 0 2px 16px 0 rgba(0, 0, 0, 0.06);
    border-top-left-radius: 10px;
    border-bottom-left-radius: 10px;
    overflow: hidden;
  }
  &__item {
    padding: calc(var(--app-spacing-small) * 2);
    flex-direction: column;
    justify-content: center;
    cursor: pointer;
    color: var(--el-text-color-primary);
    user-select: none;
    white-space: nowrap;
    border-radius: var(--el-border-radius-base);
    &:hover {
      background-color: var(--app-icon-hover-bg);
    }
    &.active {
      color: var(--el-color-primary);
      font-weight: bold;
    }
    span {
      font-size: 13px;
      margin-top: 5px;
    }
  }
}
</style>
