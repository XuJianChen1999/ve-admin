<template>
  <el-col :lg="lg">
    <el-form-item :label="label" :label-width="labelWidth" :prop="prop">
      <slot />
    </el-form-item>
  </el-col>
</template>

<script setup name="ColWrapper">
import { colWrapperProps } from './props'

defineProps(colWrapperProps)
</script>
