<!--
 * @Author: Xujianchen
 * @Date: 2025-01-02 15:46:33
 * @LastEditors: Xujianchen
 * @LastEditTime: 2025-01-06 17:04:56
 * @Description: 布局样式
-->
<template>
  <div class="layout-box">
    <el-tooltip
      v-for="item in layoutList"
      :key="item.value"
      :content="item.label"
      :placement="item.placement"
      :show-after="200"
      :effect="effect"
    >
      <div
        :class="[
          `layout-item layout-${item.value}`,
          { 'is-active': layout === item.value },
        ]"
        @click="toggleLayout(item.value)"
      >
        <!-- default -->
        <template v-if="item.value === 'default'">
          <div class="layout-dark"></div>
          <div class="layout-container">
            <div class="layout-light"></div>
            <div class="layout-content"></div>
          </div>
        </template>
        <!-- classic -->
        <template v-if="item.value === 'classic'">
          <div class="layout-dark"></div>
          <div class="layout-container">
            <div class="layout-light"></div>
            <div class="layout-content"></div>
          </div>
        </template>
        <!-- horizontal -->
        <template v-if="item.value === 'horizontal'">
          <div class="layout-dark"></div>
          <div class="layout-content"></div>
        </template>
        <!-- columns -->
        <template v-if="item.value === 'columns'">
          <div class="layout-dark"></div>
          <div class="layout-light"></div>
          <div class="layout-content"></div>
        </template>
        <icon v-show="layout === item.value" name="CircleCheckFilled" />
      </div>
    </el-tooltip>
  </div>
</template>

<script setup>
import { DARK_THEME, LIGHT_THEME } from '@/const/theme'
import { LAYOUTS } from '@/store/const'
import useConfigStore from '@/store/modules/config'

const configStore = useConfigStore()

const layout = computed(() => configStore.globalConfig.layout)
const effect = computed(() =>
  configStore.globalConfig.theme === DARK_THEME ? LIGHT_THEME : DARK_THEME,
)

const layoutList = [
  { label: '默认', value: LAYOUTS.Default, placement: 'top' },
  { label: '经典', value: LAYOUTS.Classic, placement: 'top' },
  { label: '横向', value: LAYOUTS.Horizontal, placement: 'bottom' },
  { label: '分栏', value: LAYOUTS.Columns, placement: 'bottom' },
]

function toggleLayout(value) {
  configStore.setConfig('layout', value)
  configStore.changeLayoutHorizontalStyle(value)
}
</script>

<style scoped lang="scss">
.layout-box {
  position: relative;
  display: flex;
  // flex-wrap: wrap;
  justify-content: space-between;

  .layout-item {
    position: relative;
    box-sizing: border-box;
    width: 66px;
    height: 58px;
    padding: 6px;
    cursor: pointer;
    border-radius: 5px;
    box-shadow: 0 0 5px 1px var(--el-border-color-dark);
    transition: all 0.2s;

    .layout-dark {
      background-color: var(--el-color-primary);
      border-radius: 3px;
    }

    .layout-light {
      background-color: var(--el-color-primary-light-5);
      border-radius: 3px;
    }

    .layout-content {
      background-color: var(--el-color-primary-light-8);
      border: 1px dashed var(--el-color-primary);
      border-radius: 3px;
    }

    .el-icon {
      position: absolute;
      right: 10px;
      bottom: 10px;
      color: var(--el-color-primary);
      transition: all 0.2s;
    }

    &:hover {
      box-shadow: 0 0 5px 1px var(--el-text-color-secondary);
    }
  }

  .is-active {
    box-shadow: 0 0 0 2px var(--el-color-primary) !important;
  }

  .layout-default {
    display: flex;
    justify-content: space-between;
    margin-bottom: $space-medium-s;

    .layout-dark {
      width: 20%;
    }

    .layout-container {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      width: 72%;

      .layout-light {
        height: 20%;
      }

      .layout-content {
        height: 67%;
      }
    }
  }

  .layout-classic {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    margin-bottom: $space-medium-s;

    .layout-dark {
      height: 22%;
    }

    .layout-container {
      display: flex;
      justify-content: space-between;
      height: 70%;

      .layout-light {
        width: 20%;
      }

      .layout-content {
        width: 70%;
      }
    }
  }

  .layout-horizontal {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    margin-bottom: $space-small;

    .layout-dark {
      height: 20%;
    }

    .layout-content {
      height: 67%;
    }
  }

  .layout-columns {
    display: flex;
    justify-content: space-between;
    margin-bottom: $space-small;

    .layout-dark {
      width: 14%;
    }

    .layout-light {
      width: 17%;
    }

    .layout-content {
      width: 55%;
    }
  }
}
</style>
