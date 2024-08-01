<template>
  <el-result
    title="403"
    sub-title="抱歉，你无权访问该页面"
  >
    <template #icon>
      <icon
        :type="ICON_TYPE.SVG"
        :style="{ width: '280px', height: '280px' }"
        name="403"
      />
    </template>
    <template #extra>
      <el-button type="primary">返回</el-button>
    </template>
  </el-result>
</template>

<script setup>
import { ICON_TYPE } from '@/const'
</script>