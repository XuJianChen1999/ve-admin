<template>
  <el-card header="上传Excel文件">
    <upload-excel :on-success="handleSuccess" :before-upload="beforeUpload" />
    <data-table :show-action="false" :data="tableData" :columns="tableHeader" border> </data-table>
  </el-card>
</template>

<script setup lang="ts">
import { message } from '@/app/message'
import type { ColumnProps } from '@/components/table/types'
import DataTable from '@/components/table/index.vue'
import UploadExcel, { type ExcelData } from '@/components/upload/excel/index.vue'

const tableData = ref<string[]>([])
const tableHeader = ref<ColumnProps[]>([])

const beforeUpload = (file: File) => {
  const isLt1M = file.size / 1024 / 1024 < 1

  if (isLt1M) {
    return true
  }

  message.warning('不能上传超过1MB的文件')
  return false
}
const handleSuccess = ({ results, header }: ExcelData) => {
  tableData.value = results || []
  tableHeader.value = header?.map((item) => ({ prop: item, label: item })) || []
}
</script>
