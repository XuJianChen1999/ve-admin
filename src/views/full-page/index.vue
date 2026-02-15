<template>
  <el-main>
    <el-page-header :icon="renderIcon({ name: 'arrow-left' })" @back="$router.go(-1)">
      <template #content>
        <el-text class="text-large font-600 mr-3">这是一个全屏页面</el-text>
      </template>
    </el-page-header>
  </el-main>
</template>

<script setup lang="ts">
import { renderIcon } from '@/app/render'
</script>
