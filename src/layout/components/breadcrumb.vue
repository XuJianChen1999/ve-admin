<template>
  <el-breadcrumb :separator-icon="ArrowRight">
    <transition-group name="breadcrumb">
      <template v-for="item in $route.meta.breadcrumb" :key="item.path">
        <el-breadcrumb-item
          v-show="item.path !== '/' && !item.meta?.hiddenBreadcrumb"
          class="breadcrumb-item flex"
        >
          <div class="flex">
            <el-icon v-show="item.meta.icon" class="breadcrumb-icon">
              <!-- FIXME: icon使用了shadowRef包裹处理，需要.value -->
              <component :is="item.meta.icon.value" />
            </el-icon>
            <span>{{ item.meta.title }}</span>
          </div>
        </el-breadcrumb-item>
      </template>
    </transition-group>
  </el-breadcrumb>
</template>

<script setup>
import { ArrowRight } from '@element-plus/icons-vue'
</script>

<style lang="scss" scoped>
:deep(.el-breadcrumb) {
  line-height: inherit;
}
:deep(.el-breadcrumb__inner) {
  cursor: pointer;
  color: var(--el-header-text-color);
  line-height: var(--el-header-height);
  &:hover {
    color: var(--el-color-primary);
  }
}
.breadcrumb-icon {
  margin-right: calc($space-small-s / 2);
  font-size: $font-size-medium-x;
}
</style>
