<template>
  <Wrapper>
    <el-card shadow="never">
      <el-button link type="primary" icon="View" @click="open"
        >查看文档</el-button
      >
      <dynamic-form
        ref="formRef"
        :items="items"
        :model="defaultValue"
        :rules="rules"
      ></dynamic-form>
      <el-button type="primary" @click="getValue">获取值</el-button>
      <el-button @click="reset">重置</el-button>
      <el-button type="warning" @click="validate">form校验</el-button>
      <el-button type="primary" @click="addItem">增加一项</el-button>
      <el-button type="danger" @click="removeItem"
        >删除一项(根据prop)</el-button
      >
      <el-button @click="getAllFields">获取所有fields</el-button>
    </el-card>
    <el-card v-if="formData" shadow="never" style="margin-top: 13px">
      {{ formData }}
    </el-card>

    <docs-modal v-model="visible" />
  </Wrapper>
</template>

<script setup>
import { ElMessage } from 'element-plus'
import useModal from '@/hooks/useModal'
import DynamicForm from '@/components/form'
import DocsModal from '../components/docs-modal'

const { visible, open } = useModal()

const formRef = ref(null)
const formData = ref(null)
const defaultValue = ref({
  name: '初始值---default',
  place: [],
  transportation: 'self-driving',
  enable: 'open',
  foods: ['option2'],
  date: '2025-01-18',
  time: '12:00:00',
})
const items = ref([
  {
    label: '姓名',
    prop: 'name',
    component: 'input',
    value: '初始值',
    componentProps: {
      placeholder: '请输入姓名',
    },
  },
  {
    label: '地点',
    prop: 'place',
    component: 'select',
    value: [],
    componentProps: {
      placeholder: '选择地点',
      options: [
        { label: '北京', value: 'beijing' },
        { label: '上海', value: 'shanghai' },
        { label: '广州', value: 'guangzhou' },
        { label: '深圳', value: 'shenzhen' },
      ],
    },
  },
  {
    label: '交通方式',
    prop: 'transportation',
    component: 'radio',
    value: 'self-driving',
    componentProps: {
      placeholder: '交通方式',
      options: [
        { label: '公交', value: 'bus' },
        { label: '地铁', value: 'subway' },
        { label: '自驾', value: 'self-driving' },
        { label: '骑行', value: 'cycling' },
        { label: '飞机', value: 'plane' },
      ],
    },
  },
  {
    label: '开关',
    prop: 'enable',
    component: 'switch',
    value: 'open',
    componentProps: {
      activeText: '开',
      inactiveText: '关',
      activeValue: 'open',
      inactiveValue: 'close',
      inlinePrompt: true,
    },
  },
  {
    label: '食物',
    prop: 'foods',
    component: 'checkbox',
    value: ['option2'],
    componentProps: {
      options: [
        { label: '食物1', value: 'option1' },
        { label: '食物2', value: 'option2' },
        { label: '食物3', value: 'option3' },
      ],
    },
  },
  {
    label: '日期选择',
    prop: 'date',
    component: 'date-picker',
    value: '2025-01-18',
    componentProps: {
      type: 'date',
      valueFormat: 'YYYY-MM-DD',
    },
  },
  {
    label: '时间选择',
    prop: 'time',
    component: 'time-picker',
    value: '16:40:40',
    componentProps: {
      valueFormat: 'HH:mm:ss',
      placeholder: '选择时间',
    },
  },
])
const rules = ref({
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  place: [{ required: true, message: '请选择地点', trigger: 'change' }],
  transportation: [
    { required: true, message: '请选择交通方式', trigger: 'change' },
  ],
  foods: [
    {
      validator: (rule, value, callback) => {
        if (value.length < 2) {
          callback(new Error('至少选择两种食物'))
        } else {
          callback()
        }
      },
      trigger: 'change',
    },
  ],
})

function getValue() {
  console.log(formRef.value.getValues())
  formData.value = JSON.stringify(formRef.value.getValues())
}

function getAllFields() {
  ElMessage.success('打开哦控制台查看')
  console.log(formRef.value.fields)
}

function reset() {
  formRef.value.resetFields()
  formData.value = null
}

function validate() {
  formRef.value.validate()
}

function addItem() {
  formRef.value.addItem({
    label: '新增项',
    prop: 'newField',
    component: 'input',
    value: '',
    rule: [{ required: true, message: '请输入内容', trigger: 'blur' }],
    componentProps: {
      placeholder: '请输入内容',
      type: 'textarea',
      rows: 6,
      prefixIcon: 'Bell',
    },
  })
}

function removeItem() {
  formRef.value.removeItem('newField')
}
</script>
