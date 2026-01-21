<template>
  <div class="layout-box">
    <el-tooltip
      v-for="item in layoutList"
      :key="item.value"
      :content="item.label"
      :placement="item.placement"
      :effect="popperEffect"
      :show-after="200"
    >
      <div
        :class="[`layout-item layout-${item.value}`, { 'is-active': layout === item.value }]"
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

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Layouts } from '@/constant'
import type { LayoutsType } from '@/stores/interface/config'
import useConfigStore from '@/stores/modules/config'

const { t } = useI18n()
const configStore = useConfigStore()

const layout = computed(() => configStore.config.layout)
const popperEffect = computed(() => configStore.popperEffect)

const layoutList = [
  { label: t('layouts.layoutDefault'), value: Layouts.Default, placement: 'top' },
  { label: t('layouts.layoutClassic'), value: Layouts.Classic, placement: 'top' },
  { label: t('layouts.layoutHorizontal'), value: Layouts.Horizontal, placement: 'bottom' },
  { label: t('layouts.layoutColumns'), value: Layouts.Columns, placement: 'bottom' },
]

const toggleLayout = (value: LayoutsType) => {
  configStore.setConfig('layout', value)
}
</script>

<style scoped lang="scss">
.layout-box {
  position: relative;
  display: flex;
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
    margin-bottom: 20px;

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
    margin-bottom: 20px;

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
    margin-bottom: 15px;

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
    margin-bottom: 15px;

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
