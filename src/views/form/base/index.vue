<template>
  <el-card shadow="never">
    <template #header>
      <el-space :size="50">
        <el-text size="large">基本使用</el-text>
        <div>
          <el-button
            type="primary"
            plain
            :icon="renderIcon({ name: 'pointer' })"
            @click="docsRef?.open()"
            >表单配置项说明</el-button
          >
          <el-button
            type="warning"
            :icon="renderIcon({ name: 'code', svg: true })"
            plain
            @click="exposeRef?.open()"
            >expose</el-button
          >
        </div>
      </el-space>
    </template>
    <dynamic-form
      ref="formRef"
      v-model="formData"
      :configs="formConfig"
      label-width="110px"
      @validate="handleValid"
    >
      <template #action>
        <el-button type="primary" @click="submit">提交</el-button>
      </template>
    </dynamic-form>

    <docs-modal ref="docsRef" />
    <expose-modal ref="exposeRef" />
  </el-card>
</template>

<script setup lang="tsx">
import type { DynamicFormInstance } from '@/components/dynamic-form/types'
import { ElMessage } from 'element-plus'
import { renderIcon } from '@/app/render'
import formConfig from './config'
import DynamicForm from '@/components/dynamic-form/index.vue'
import DocsModal from './components/docs-modal/index.vue'
import ExposeModal from './components/expose-modal/index.vue'

const docsRef = ref<InstanceType<typeof DocsModal>>()
const exposeRef = ref<InstanceType<typeof ExposeModal>>()
const formRef = ref<DynamicFormInstance | null>(null)
const formData = ref({
  input: '',
  textarea: '',
  select: '',
  number: 2,
  date: '',
  daterange: [],
  cascader: [],
  radio: 'option1',
  checkbox: ['option1'],
  slider: 50,
  switch: true,
  inputTags: ['tag1', 'tag2'],
  rate: 3,
  treeSelect: [],
})

const submit = () => {
  console.log(formRef.value)
  formRef.value?.validate()
}

const handleValid = () => {
  ElMessage.success('触发el-form emits validate事件')
}
</script>

<style scoped>
.el-text {
  font-weight: bold;
}
</style>
