<template>
  <el-card :shadow="shadow" :header="header" class="card-box">
    <template v-if="$slots.header" #header>
      <slot name="header"></slot>
    </template>
    <el-form ref="formRef" :model="formModel" :rules="rules" v-bind="{ ...formConfig, ...props }">
      <slot></slot>
    </el-form>
    <slot name="content" />
  </el-card>
</template>

<script setup name="CardForm">
import { updateModelValue } from '@/utils/utils'
import { cardFormProps } from './props'
import useForm from '@/hooks/useForm'

const props = defineProps(cardFormProps)
const emit = defineEmits(['update:modelValue'])

const { formConfig } = useForm()

const formRef = ref(null)

const formModel = computed({
  get: () => props.modelValue,
  set: (value) => updateModelValue({ emit, value, isModal: false }),
})

async function validate() {
  await formRef.value.validate()
}

defineExpose({ formRef, validate })
</script>
