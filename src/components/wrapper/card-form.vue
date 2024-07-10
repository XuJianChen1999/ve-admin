<template>
  <el-card :shadow="shadow" :header="header" :body-style="{ 'padding-bottom': 0 }" class="card-box">
    <template v-if="$slots.header" #header>
      <slot name="header"></slot>
    </template>
    <el-form ref="formRef" :model="modelValue" :rules="rules" v-bind="{ ...formConfig, ...props }">
      <slot></slot>
    </el-form>
    <slot name="content" />
  </el-card>
</template>

<script setup name="CardForm">
import { cardFormProps } from './props'
import useForm from '@/hooks/useForm'

const modelValue = defineModel({ type: Object, default: () => { } })
const props = defineProps(cardFormProps)

const { formConfig } = useForm()

const formRef = ref(null)

defineExpose({
  validate: () => formRef.value?.validate(),
  resetFields: () => formRef.value?.resetFields(),
})
</script>
