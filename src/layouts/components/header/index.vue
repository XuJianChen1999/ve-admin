<template>
  <el-header class="layout-header">
    <div :class="['layout-header__base', 'flex', { 'display-none': config.contentFullScreen }]">
      <el-space :size="10">
        <div
          v-if="!isMobile && !([Layouts.Columns] as LayoutsType[]).includes(config.layout)"
          class="icon-box"
          @click="configStore.setConfig('collapsed', !config.collapsed)"
        >
          <icon :name="!config.collapsed ? 'Fold' : 'Expand'" />
        </div>
        <breadcrumb v-if="breadcrumbVisible" />
      </el-space>
      <div class="layout-header__right flex">
        <toolbar />
      </div>
    </div>

    <tabs-view v-if="tabsViewVisible" />
  </el-header>
</template>

<script setup lang="ts">
import { Layouts } from '@/constant'
import type { LayoutsType } from '@/stores/types/config'
import useConfigStore from '@/stores/modules/config'
import Breadcrumb from '@/layouts/components/header/components/breadcrumb.vue'
import Toolbar from '@/layouts/components/toolbar/index.vue'
import TabsView from '@/layouts/components/tabs-view/index.vue'

const configStore = useConfigStore()

const config = computed(() => configStore.config)
const isMobile = computed(() => configStore.isMobile)
const breadcrumbVisible = computed(
  () => config.value.layout !== Layouts.Classic && !isMobile.value && config.value.breadcrumbVisible
)
const tabsViewVisible = computed(
  () => config.value.layout !== Layouts.Classic && config.value.tabsViewVisible
)
</script>

<style scoped lang="scss">
.layout-header {
  background-color: var(--el-bg-color);
  padding: 0;
  &__base {
    height: var(--app-header-height) !important;
    justify-content: space-between;
<<<<<<< HEAD
    padding: 0 calc(20px - var(--app-spacing-small) * 2);
=======
    padding: 0 calc(20px - $app-spacing * 2);
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
  }
  &__left {
    :deep(.el-icon) {
      margin-right: 20px;
    }
  }
  &__right {
    flex: 1;
    justify-content: flex-end;
  }
}
</style>
