<template>
  <div class="exception flex">
    <icon name="403" size="360" svg />
    <el-text>暂无权限访问此页面</el-text>
    <el-space>
      <el-button type="warning" :icon="renderIcon({ name: 'reload', type: IconTypeMap.Svg })"
        >申请访问</el-button
      >
      <el-button
        type="primary"
        :icon="renderIcon({ name: 'home', type: IconTypeMap.Svg })"
        @click="$router.replace(`/${REDIRECT_HOME_NAME}`)"
        >返回首页</el-button
      >
    </el-space>
  </div>
</template>

<script setup lang="ts">
import { renderIcon } from '@/app/render'
import { IconTypeMap } from '@/constant'
import { REDIRECT_HOME_NAME } from '@/constant/router'
</script>

<style lang="scss">
.exception {
  flex-direction: column;
  width: 100%;
  margin-top: 13vh;
  .el-text {
    margin-top: 50px;
    margin-bottom: 20px;
    font-size: 14px;
  }
}
</style>
