<template>
  <el-card shadow="never" header="动态表单">
    <el-row :gutter="30">
      <el-col :lg="4">
        <el-select v-model="componentType" placeholder="请选择" @change="handleChange">
          <el-option
            v-for="item in options"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          >
          </el-option>
        </el-select>
      </el-col>
      <el-col :lg="4">
        <el-input v-model="prop" placeholder="输入prop"></el-input>
      </el-col>
      <el-col :lg="4">
        <el-input v-model="label" placeholder="输入label"></el-input>
      </el-col>
      <el-col :lg="4">
        <el-button type="primary" @click="addField">添加</el-button>
      </el-col>
    </el-row>
    <el-divider>
      <el-tag type="success">form</el-tag>
    </el-divider>
    <DynamicForm ref="formRef" v-model="formData" :configs="formConfig">
      <template #action>
        <el-button type="primary" @click="submit">校验</el-button>
        <el-button type="primary" @click="reset">重置</el-button>
      </template>
    </DynamicForm>

    <Modal :close-on-click-modal="false">
      <div>
        <div class="flex" style="margin-bottom: 20px">
          <span>label: </span>
          <el-input v-model="modalOptions.label" placeholder="填写option label"></el-input>
        </div>
        <div class="flex">
          <span>value: </span>
          <el-input v-model="modalOptions.value" placeholder="填写option value"></el-input>
        </div>
      </div>
      <template #footer>
        <el-button type="primary" @click="submitOption">提交</el-button>
      </template>
    </Modal>
  </el-card>
</template>

<script setup lang="ts">
import type {
  FormConfig,
  ComponentType,
  DynamicFormInstance,
} from '@/components/dynamic-form/types'
import { ElMessage } from 'element-plus'
import { renderIcon } from '@/app/render'
import { useModal } from '@/hooks/useModal'
import DynamicForm from '@/components/dynamic-form/index.vue'

type OptionItem = {
  label: string
  value: any
}

const { Modal, open, close } = useModal()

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
    component: 'input',
    prop: 'userName2',
    label: '用户名1',
    props: {
      placeholder: '请输入用户名',
      clearable: true,
      type: 'textarea',
    },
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
const componentType = ref<ComponentType | undefined>()
const prop = ref<string>('')
const label = ref<string>('')
const componentOptions = ref<OptionItem[]>([])
const modalOptions = ref<OptionItem>({ label: '', value: '' })
const options = [
  { label: '输入框', value: 'input' },
  { label: '选择框', value: 'select' },
  { label: '日期选择器', value: 'date-picker' },
  { label: '单选框', value: 'radio' },
  { label: '多选框', value: 'checkbox' },
  { label: '文本域', value: 'textarea' },
  { label: '开关', value: 'switch' },
  { label: '时间选择器', value: 'time-picker' },
  { label: '评分', value: 'rate' },
]

const addField = () => {
  if (!componentType.value || !prop.value) {
    ElMessage({
      message: '请选择组件类型、输入prop',
      type: 'warning',
    })
    return
  }

  formConfig.value.push({
    component: componentType.value!,
    prop: prop.value,
    label: label.value || prop.value,
    formItemProps: {
      required: true,
    },
  })
}

const submit = async () => {
  console.log(formRef.value)
  console.log(formData.value)
  await formRef.value?.validate()
}

const reset = () => {
  formRef.value?.resetFields()
}

const handleChange = (val: ComponentType) => {
  if (['select', 'radio', 'checkbox'].includes(val!)) {
    open()
  }
}

const submitOption = () => {
  const { label, value } = modalOptions.value
  if (!label || !value) {
    return ElMessage({
      message: '请填写选项标签和值',
      type: 'warning',
    })
  }

  componentOptions.value.push({ label, value })
  formConfig.value.push({
    component: componentType.value!,
    prop: prop.value,
    label: 'default',
    formItemProps: {
      required: true,
    },
    props: {
      options: componentOptions.value,
    },
  })
  close()
}
</script>
