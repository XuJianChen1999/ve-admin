<template>
  <el-breadcrumb separator-icon="ArrowRight">
    <transition-group name="breadcrumb">
      <template v-for="item in $route.meta.breadcrumb" :key="item.path">
        <el-breadcrumb-item
          v-show="item.path !== '/' && !item.meta?.hiddenBreadcrumb"
          class="breadcrumb-item flex"
        >
          <el-space :size="6">
            <icon v-show="item.meta.icon" :name="item.meta?.icon" :type="item.meta?.iconType" />
            <span>{{ item.meta.title }}</span>
          </el-space>
        </el-breadcrumb-item>
      </template>
    </transition-group>
  </el-breadcrumb>
</template>

<script setup>
import Icon from '@/components/icon'
</script>
