<template>
  <el-card shadow="never" header="基本表单">
    <DynamicForm ref="formRef" v-model="formData" :configs="formConfig">
      <template #action>
        <el-button type="primary" @click="submit">提交</el-button>
      </template>
    </DynamicForm>
  </el-card>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { renderIcon } from '@/app/render'
import type { FormConfig, DynamicFormInstance } from '@/components/dynamic-form/types'
import DynamicForm from '@/components/dynamic-form/index.vue'

const formRef = ref<DynamicFormInstance | null>(null)
const formData = ref({
  userName: '',
  userRole: '',
  createDate: '',
  radio: 'option1',
  checkbox: ['option1'],
})
const formConfig = ref<FormConfig[]>([
  {
    component: 'input',
    prop: 'userName',
    label: '用户名',
    rules: [{ required: true, message: '必填' }],
    props: {
      placeholder: '请输入用户名',
      clearable: true,
    },
    slots: [
      {
        name: 'prepend',
        content: () => renderIcon({ name: 'search' }),
      },
      {
        name: 'append',
        content: '.com',
      },
    ],
  },
  {
    component: 'select',
    prop: 'userRole',
    label: '角色',
    props: {
      placeholder: '请选择',
      style: { width: '100%' },
      options: [
        { label: '管理员', value: 'admin' },
        { label: '普通用户', value: 'user' },
      ],
    },
    on: {
      change: (val) => {
        ElMessage({
          message: `你选择了角色: ${val}`,
          type: 'success',
        })
      },
    },
    slots: [
      {
        name: 'header',
        content: '这是自定义的el-select header',
      },
      {
        name: 'footer',
        content: () => h('div', { style: { color: 'red' } }, '我是footer'),
      },
    ],
  },
  {
    component: 'date-picker',
    prop: 'createDate',
    label: '日期',
    props: {
      type: 'date',
      placeholder: '选择日期',
    },
  },
  {
    component: 'radio',
    prop: 'radio',
    label: '单选',
    props: {
      mode: 'radio-button',
      options: [
        { label: '选项1', value: 'option1' },
        { label: '选项2', value: 'option2' },
      ],
    },
  },
  {
    component: 'checkbox',
    prop: 'checkbox',
    label: '多选',
    show: false,
    props: {
      mode: 'checkbox-button',
      options: [
        { label: '选项1', value: 'option1' },
        { label: '选项2', value: 'option2' },
        { label: '选项3', value: 'option3' },
        { label: '选项4', value: 'option4' },
        { label: '选项5', value: 'option5', disabled: true },
      ],
    },
  },
])

const submit = () => {
  console.log(formRef.value)
}
</script>
