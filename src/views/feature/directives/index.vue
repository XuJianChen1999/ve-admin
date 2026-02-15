<!--
 * @Author: Xujianchen
 * @Date: 2026-02-04 18:12:43
 * @LastEditTime: 2026-02-13 10:20:00
 * @LastEditors: Xujianchen
 * @Description: 指令示例
-->
<template>
  <div>
    <el-card header="长按指令" shadow="never">
      <el-button v-longpress="handleLongPress">默认2s</el-button>
      <el-button v-longpress:3000="handleLongPress">自定义3s</el-button>
    </el-card>
    <el-card header="复制指令" shadow="never" class="card-box">
      <el-row :gutter="10" style="margin-bottom: 12px">
        <el-space>
          <el-input v-model="copyValue" />
          <el-button v-copy="copyValue">点击复制</el-button>
        </el-space>
      </el-row>
      <el-row :gutter="10">
        <el-space>
          <el-input v-model="copyValue2" />
          <el-button v-copy:dblclick="copyValue2">双击复制</el-button>
        </el-space>
      </el-row>
    </el-card>
    <el-card header="防抖指令" shadow="never" class="card-box">
      <el-button v-debounce="debounce">默认2s</el-button>
      <el-button v-debounce="{ delay: 3000, fn: debounce }">2s</el-button>
      <el-button v-debounce="{ fn: debounce, immediate: true }">立即执行</el-button>
      <el-button
        v-debounce="{
          fn: () => debounce('我是信息'),
          immediate: true,
        }"
        >防抖传参数</el-button
      >
    </el-card>
    <el-card shadow="never" header="权限指令">
      <el-button v-auth="['sys:user:add']">添加用户</el-button>
      <el-button v-auth="{ value: ['sys:user:delete'], disabled: true }"
        >删除用户--disabled模式不移除元素</el-button
      >
      <el-button v-auth="['sys:user:preview']">预览用户</el-button>
      <el-button v-auth="['sys:user:delete']">删除用户</el-button>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus'

const copyValue = ref('这是一段文字')
const copyValue2 = ref('这是一段双击复制的文字')

function handleLongPress() {
  ElMessage.success('长按指令生效')
}

function debounce(event: Event | string) {
  console.log('🚀🚀🚀 --- debounce --- event---', event)

  ElMessage.success(event instanceof Event ? '防抖指令生效' : event)
}
</script>
