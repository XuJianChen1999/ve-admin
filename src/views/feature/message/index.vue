<template>
  <div>
    <el-card shadow="never" header="message，用法同el-message，扩展参数请查看源码">
      <el-form :model="formData" inline>
        <el-form-item label="亮色">
          <el-switch v-model="formData.lightMode"> </el-switch>
        </el-form-item>
        <el-form-item label="纯色">
          <el-switch v-model="formData.plain"> </el-switch>
        </el-form-item>
        <el-form-item label="关闭按钮">
          <el-switch v-model="formData.closeable"> </el-switch>
        </el-form-item>
        <el-form-item label="加载中">
          <el-switch v-model="formData.loading"> </el-switch>
        </el-form-item>
        <el-form-item label="设置圆角">
          <el-input-number v-model="formData.radius"> </el-input-number>
        </el-form-item>
      </el-form>
      <el-button @click="handleClick('info')">info</el-button>
      <el-button @click="handleClick('success')">success</el-button>
      <el-button @click="handleClick('primary')">primary</el-button>
      <el-button @click="handleClick('warning')">warning</el-button>
      <el-button @click="handleClick('error')">error</el-button>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { message, type MessageType } from '@/app/message'

const formData = ref({
  lightMode: false,
  closeable: false,
  plain: false,
  loading: false,
  radius: 12,
})

const handleClick = (type: MessageType) => {
  message(type, { type, ...formData.value })
}
</script>
