<template>
  <el-col :lg="lg">
    <el-form-item :label="label" :prop="prop" :label-width="formConfig.labelWidth">
      <slot />
    </el-form-item>
  </el-col>
</template>

<script setup name="ColWrapper">
import { colWrapperProps } from './props'
import useForm from '@/hooks/useForm'

defineProps(colWrapperProps)

const { formConfig } = useForm()
</script>
