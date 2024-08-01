<template>
  <el-result
    title="404"
    sub-title="找不到此页面"
  >
    <template #icon>
      <icon
        :type="ICON_TYPE.SVG"
        :style="{ width: '280px', height: '280px' }"
        name="404"
      />
    </template>
    <template #extra>
      <el-button
        type="primary"
        @click="$router.go(-1)"
      >返回</el-button>
    </template>
  </el-result>
</template>

<script setup>
import { ICON_TYPE } from '@/const'
</script>