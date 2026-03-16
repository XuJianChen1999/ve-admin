<!--
 * @Author: Xujianchen
 * @Date: 2026-02-26 17:22:14
 * @LastEditTime: 2026-03-04 09:13:26
 * @LastEditors: Xujianchen
 * @Description: 表格搜索表单
-->
<template>
  <el-card shadow="never" :body-style="{ 'padding-bottom': '2px' }">
    <search-form
      ref="searchFormRef"
      v-model="formData"
      :label-width="labelWidth || '60px'"
      :label-position="labelPosition || 'left'"
    >
      <template v-for="item in columns" :key="item.prop">
        <search-form-item :prop="item.prop" :label="item.search?.renderLabel ?? item.label">
          <component
            :is="componentMap[item.search?.el!]"
            v-bind="item.search?.props || {}"
            v-model="formData![item.prop!]"
          />
        </search-form-item>
      </template>
      <search-form-item>
        <slot name="tool-button">
          <el-space wrap alignment="end" class="button-space">
            <el-button :icon="renderIcon({ name: 'reload', size: 14, svg: true })" @click="refresh"
              >刷新</el-button
            >
            <el-button :icon="renderIcon({ name: 'refresh', size: 14 })" @click="reset"
              >重置</el-button
            >
            <el-button
              type="primary"
              :icon="renderIcon({ name: 'search', size: 14 })"
              @click="search"
              >搜索</el-button
            >
          </el-space>
        </slot>
      </search-form-item>
    </search-form>
  </el-card>
</template>

<script setup lang="ts">
import type {
  SearchData,
  SearchFormExpose,
  SearchEmits,
  SearchFormProps,
} from '@/components/table/components/search-form/types'
import { renderIcon } from '@/app/render'
import { handleProp } from '../../utils'
import SearchForm from '@/components/search-form/index.vue'
import SearchFormItem from '@/components/search-form/item.vue'

const modelValue = defineModel<SearchData>({ default: () => ({}) })
const props = defineProps<SearchFormProps>()
const emits = defineEmits<SearchEmits>()

const searchFormRef = ref<typeof SearchForm>()
const formData = ref<SearchData>({ ...modelValue.value })
const initData = ref<SearchData>({ ...props.initParams })
const componentMap: Record<string, Component | string> = {
  input: resolveComponent('ElInput'),
  switch: resolveComponent('ElSwitch'),
  rate: resolveComponent('ElRate'),
  'input-number': resolveComponent('ElInputNumber'),
  'time-picker': resolveComponent('ElTimePicker'),
  'date-picker': resolveComponent('ElDatePicker'),
  select: defineAsyncComponent(
    () => import('@/components/dynamic-form/components/select/index.vue')
  ),
  radio: defineAsyncComponent(() => import('@/components/dynamic-form/components/radio/index.vue')),
  checkbox: defineAsyncComponent(
    () => import('@/components/dynamic-form/components/checkbox/index.vue')
  ),
}

onMounted(() => {
  props.columns?.forEach((column, index) => {
    column.search!.order = column.search?.order ?? index + 2
    const key = column.search?.key ?? handleProp(column.prop!)
    const defaultValue = column.search?.defaultValue ?? null

    formData.value![key!] = defaultValue!
    initData.value![key!] = defaultValue!
  })
})

const search = () => {
  modelValue.value = formData.value
  emits('search', formData.value)
}

const reset = () => {
  searchFormRef.value?.resetFields()
  formData.value = { ...initData.value }
  emits('reset', formData.value)
}

const refresh = () => {
  emits('refresh')
}

defineExpose<SearchFormExpose>({
  getValue: () => formData.value,
  setValue: (value: SearchData) => (formData.value = value),
})
</script>

<style scoped>
.button-space {
  width: 100%;
  justify-content: flex-end;
}
</style>
