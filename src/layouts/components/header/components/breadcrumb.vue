<template>
  <el-breadcrumb>
    <transition-group name="breadcrumb">
      <template v-for="item in breadcrumbs" :key="item?.path">
        <el-breadcrumb-item
          v-show="item.path !== '/' && !item.meta?.hiddenBreadcrumb"
          class="breadcrumb-item flex"
        >
          <div class="flex">
            <icon v-show="item?.meta?.icon" :name="item?.meta?.icon" :type="item?.meta?.iconType" />
            <span
              class="breadcrumb-item__title"
              :style="{ 'margin-left': item?.meta?.icon ? '6px' : 0 }"
              >{{ isEn ? item?.meta?.titleEn : item?.meta?.title }}</span
            >
          </div>
        </el-breadcrumb-item>
      </template>
    </transition-group>
  </el-breadcrumb>
</template>

<script setup lang="ts">
import type { RouteBreadcrumbItem } from '@/router/types'
import { SupportLanguages } from '@/constant'
import { useConfigStore } from '@/stores/modules/config'

const route = useRoute()
const configStore = useConfigStore()

const isEn = computed(() => configStore.config.lang === SupportLanguages.En)
const breadcrumbs = computed(() => {
  return (route.meta?.breadcrumb as RouteBreadcrumbItem[]) || []
})
</script>

<style scoped lang="scss">
:deep(.el-breadcrumb) {
  display: flex;
  align-items: center;
  line-height: inherit !important;
}
:deep(.el-breadcrumb__inner) {
  cursor: pointer;
  color: var(--el-header-text-color);
  line-height: var(--app-header-height);
  &:hover {
    color: var(--el-color-primary);
  }
}

.breadcrumb-item__title {
  display: block;
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
