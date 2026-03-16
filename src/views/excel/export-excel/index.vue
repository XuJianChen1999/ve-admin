<!--
 * @Author: Xujianchen
 * @Date: 2026-02-12 11:47:44
 * @LastEditTime: 2026-02-26 17:16:45
 * @LastEditors: Xujianchen
 * @Description: 导出excel
-->
<template>
  <div>
    <el-card shadow="never">
      <search-form v-model="formData" :column="4">
        <search-form-item label="文件名">
          <el-input v-model="formData.filename" placeholder="请输入文件名，默认excel-export" />
        </search-form-item>
        <search-form-item label="列宽自动">
          <el-radio-group v-model="formData.autoWidth">
            <el-radio label="是" :value="true" />
            <el-radio label="否" :value="false" />
          </el-radio-group>
        </search-form-item>
        <search-form-item label="文件类型">
          <el-select v-model="formData.bookType" placeholder="请选择文件类型">
            <el-option label="xlsx" value="xlsx" />
            <el-option label="csv" value="csv" />
            <el-option label="txt" value="txt" />
          </el-select>
        </search-form-item>

        <search-form-item>
          <el-button type="primary" :loading="loading" @click="handleExport">导出</el-button>
        </search-form-item>
      </search-form>
    </el-card>

    <data-table
      :data="list"
      :columns="[
        { label: '姓名', prop: 'name' },
        { label: '年龄', prop: 'age' },
        { label: '地址', prop: 'address' },
        { label: '说明', prop: 'desc' },
      ]"
      :show-search="false"
      :show-action="false"
    >
      <template #age="{ row }">
        <el-tag type="primary">{{ row.age }}</el-tag>
      </template>
    </data-table>
  </div>
</template>

<script setup lang="ts">
import { parseExcelTime } from '@/utils/utils'
import type { ExportOptions } from '@/app/export'
import DataTable from '@/components/table/index.vue'
import SearchForm from '@/components/search-form/index.vue'
import SearchFormItem from '@/components/search-form/item.vue'

const formData = ref<ExportOptions>({
  filename: 'export-excel',
  autoWidth: true,
  bookType: 'xlsx',
})
const loading = ref(false)
const list = [
  { name: '张三', age: 18, address: '北京', desc: '11' },
  { name: '李四', age: 20, address: '上海', desc: '1111111111' },
  { name: '王五', age: 22, address: '广州', desc: '11111' },
  { name: '赵六', age: 24, address: '深圳', desc: '111' },
  { name: '钱七', age: 26, address: '杭州', desc: '1111111111111' },
  { name: '孙八', age: 28, address: '成都', desc: '1111111' },
  { name: '周九', age: 30, address: '重庆', desc: '111111' },
  { name: '吴十', age: 32, address: '武汉', desc: '11111111' },
]

const handleExport = () => {
  loading.value = true
  import('@/app/export').then((exportFn) => {
    const tHeader = ['姓名', '年龄', '地址', '说明']
    const filterVal = ['name', 'age', 'address', 'desc']
    const data = formatJson(filterVal, list)

    exportFn.export_json_to_excel({
      header: tHeader,
      data,
      ...formData.value,
    })
    loading.value = false
  })
}

function formatJson(filterVal: string[], jsonData: any[]) {
  return jsonData.map((v) =>
    filterVal.map((j) => {
      if (j === 'timestamp') {
        return parseExcelTime(v[j])
      } else {
        return v[j]
      }
    })
  )
}
</script>
