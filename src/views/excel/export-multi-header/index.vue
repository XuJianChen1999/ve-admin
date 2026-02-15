<template>
  <div>
    <el-button type="primary" @click="handleExport">导出</el-button>

    <data-table :data="tableData" :columns="columns"> </data-table>
  </div>
</template>

<script setup lang="ts">
import DataTable from '@/components/table/index.vue'
import { parseExcelTime } from '@/utils/utils'

const tableData = [
  {
    date: '2016-05-03',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-02',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-04',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-08',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-06',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-07',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
]
const columns = [
  { prop: 'date', label: '日期' },
  {
    prop: 'address',
    label: '地址',
    children: [
      { prop: 'state', label: 'State' },
      { prop: 'city', label: 'City' },
    ],
  },
  { prop: 'name', label: '姓名' },
]

function handleExport() {
  import('@/app/export').then((excel) => {
    const multiHeader = [['日期', '地址信息', '', '', '姓名']] as unknown as string[][]
    const tHeader = ['', 'State', 'City', 'Address', '']
    const filterVal = ['date', 'state', 'city', 'address', 'name']
    const data = formatJson(filterVal, tableData)

    excel.export_json_to_excel({
      multiHeader,
      header: tHeader,
      data,
      merges: ['A1:A2', 'B1:D1', 'E1:E2'],
      filename: '多级表头',
    })
  })
}

function formatJson(filterVal, jsonData) {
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
