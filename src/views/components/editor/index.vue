<!--
 * @Author: Xujianchen
 * @Date: 2026-01-30 10:12:33
 * @LastEditTime: 2026-02-10 09:31:48
 * @LastEditors: Xujianchen
 * @Description: 
-->
<template>
  <div>
    <editor ref="tinymceRef" v-model="content" />
    <el-space style="margin: 20px 0">
      <el-button type="primary" @click="getValue">获取值</el-button>
      <el-button type="primary" @click="clear">清空</el-button>

      <el-link
        type="primary"
        href="https://www.tiny.cloud/docs/tinymce/latest/vue-cloud/"
        target="_blank"
        >更多用法查看tinymce-vue官方文档</el-link
      >
    </el-space>
    <el-descriptions border :column="1" label-width="200">
      <el-descriptions-item label="html">{{ result.html }}</el-descriptions-item>
      <el-descriptions-item label="activeHtml">{{ result.activeHtml }}</el-descriptions-item>
      <el-descriptions-item label="text">{{ result.text }}</el-descriptions-item>
    </el-descriptions>
  </div>
</template>

<script setup lang="ts">
import Editor from '@/components/tinymce/index.vue'

const tinymceRef = useTemplateRef('tinymceRef')

const content = ref<string>('')
const result = ref({
  html: '',
  activeHtml: '',
  text: '',
})

const getValue = () => {
  console.log(tinymceRef.value)
  const res: any = tinymceRef.value?.getValue()

  result.value = res
}

const clear = () => {
  tinymceRef.value?.clear()
}
</script>
