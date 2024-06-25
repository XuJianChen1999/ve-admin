<template>
  <el-breadcrumb :separator-icon="ArrowRight">
    <transition-group name="breadcrumb">
      <template v-for="item in $route.meta.breadcrumb" :key="item.path">
        <el-breadcrumb-item
          v-show="item.path !== '/' && !item.meta?.hiddenBreadcrumb"
          class="breadcrumb-item flex"
        >
          <div class="flex">
            <menu-icon :meta="item.meta" />
            <span class="breadcrumb-title">{{ item.meta.title }}</span>
          </div>
        </el-breadcrumb-item>
      </template>
    </transition-group>
  </el-breadcrumb>
</template>

<script setup>
import { ArrowRight } from '@element-plus/icons-vue'
import MenuIcon from './menu-icon'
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
.breadcrumb-title {
  margin-left: calc($space-small-s / 2);
}
</style>
