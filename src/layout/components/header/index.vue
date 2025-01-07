<template>
  <el-header class="app-header">
    <div
      :class="['top', 'flex', { displayNone: globalConfig.contentFullScreen }]"
    >
      <div class="left flex">
        <template v-if="!isMobile">
          <icon
            :name="!globalConfig.isCollapse ? 'Fold' : 'Expand'"
            size="22"
            class="collapse"
            @click="setConfig('isCollapse', !globalConfig.isCollapse)"
          />
          <breadcrumb v-show="globalConfig.isShowBreadcrumb" />
        </template>
      </div>
      <div class="right flex">
        <tool-bar />
      </div>
    </div>

    <tabs-view v-show="isShowTab" />
  </el-header>
</template>

<script setup>
import { LAYOUTS } from '@/store/const'
import useConfigStore from '@/store/modules/config'
import Breadcrumb from './components/breadcrumb'
import tabsView from './components/tabs-view'
import ToolBar from '../tool-bar'

const configStore = useConfigStore()
const { setConfig } = useConfigStore()

const globalConfig = computed(() => inject('globalConfig').value)
const isMobile = computed(() => configStore.isMobile)
const isShowTab = computed(() => {
  const config = globalConfig.value
  if (config.layout === LAYOUTS.Classic) return false
  return config.isShowTab
})
</script>

<style lang="scss" scoped>
:focus-visible {
  outline: none;
}

.app-header {
  width: 100%;
  background-color: var(--el-bg-color);
  padding: 0;

  .top {
    justify-content: space-between;
    border-bottom: 1px solid #e4e7ed;
    padding: var(--el-header-padding);
    padding-right: 0;
  }
}

.left .el-icon {
  margin-right: $space-medium-s;

  &:hover {
    color: var(--el-color-primary);
  }
}
</style>
