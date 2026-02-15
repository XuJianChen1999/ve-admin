<template>
  <div class="exception flex">
    <icon name="500" size="360" svg />
    <el-text type="danger">服务器内部错误，请联系管理员</el-text>
    <el-space>
      <el-button :icon="renderIcon({ name: 'reload', type: IconTypeMap.Svg })">刷新页面</el-button>
    </el-space>
  </div>
</template>

<script setup lang="ts">
import { renderIcon } from '@/app/render'
import { IconTypeMap } from '@/constant'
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
