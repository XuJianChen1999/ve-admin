<!--
 * @Author: Xujianchen
 * @Date: 2026-02-10 18:13:30
 * @LastEditTime: 2026-02-12 10:16:23
 * @LastEditors: Xujianchen
 * @Description: 
-->
<template>
  <div class="exception flex">
    <icon name="404" size="360" svg />
    <el-text>页面走丢了~</el-text>
    <el-space>
      <el-button type="primary" :icon="renderIcon({ name: 'back' })" @click="$router.go(-1)"
        >返回上一页</el-button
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
