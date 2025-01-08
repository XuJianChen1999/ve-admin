<!--
 * @Author: Xujianchen
 * @Date: 2025-01-06 08:34:30
 * @LastEditors: Xujianchen
 * @LastEditTime: 2025-01-08 15:47:57
 * @Description: 
-->
<template>
  <el-header class="app-header">
    <div
      :class="[
        'app-header-top',
        'flex',
        { displayNone: globalConfig.contentFullScreen },
      ]"
    >
      <div class="app-header-left flex">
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
      <div class="app-header-right flex">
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
import tabsView from '../tabs-view'
import ToolBar from '../tool-bar'

const configStore = useConfigStore()
const { setConfig } = useConfigStore()

const globalConfig = computed(() => configStore.globalConfig)
const isMobile = computed(() => configStore.isMobile)
const isShowTab = computed(() => {
  const config = globalConfig.value
  if (config.layout === LAYOUTS.Classic) return false
  return config.isShowTab
})
</script>

<style lang="scss" scoped>
:deep(.tabs-view) {
  border-top: 1px solid var(--el-border-color);
}

:focus-visible {
  outline: none;
}

.app-header {
  width: 100%;
  background-color: var(--el-bg-color);
  padding: 0;

  &-top {
    height: $app-header-height !important;
    justify-content: space-between;
    padding: var(--el-header-padding);
    padding-right: 0;
  }
  &-left {
    .el-icon {
      margin-right: $space-medium-s;

      &:hover {
        color: var(--el-color-primary);
      }
    }
  }
}

// .left .el-icon {
//   margin-right: $space-medium-s;

//   &:hover {
//     color: var(--el-color-primary);
//   }
// }
</style>
