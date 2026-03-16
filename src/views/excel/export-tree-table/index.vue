<template>
  <div>
    <el-alert type="warning" title="点击右侧下载按钮进行导出"></el-alert>
    <data-table
      :data="tableData"
      :show-search="false"
      :columns="columns"
      row-key="id"
      @download="handleExport"
    >
    </data-table>
  </div>
</template>

<script setup lang="ts">
import { parseExcelTime } from '@/utils/utils'
import DataTable from '@/components/table/index.vue'

const tableData = [
  {
    id: 1,
    date: '2016-05-03',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
    children: [
      {
        id: 2,
        date: '2016-05-04',
        name: 'Tom',
        state: 'California',
        city: 'Los Angeles',
        address: 'No. 189, Grove St, Los Angeles',
        zip: 'CA 90036',
      },
      {
        id: 3,
        date: '2016-05-04',
        name: 'Tom',
        state: 'California',
        city: 'Los Angeles',
        address: 'No. 189, Grove St, Los Angeles',
        zip: 'CA 90036',
      },
    ],
  },
  {
    id: 4,
    date: '2016-05-02',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    id: 5,
    date: '2016-05-04',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
]
const columns = [
  { prop: 'date', label: '日期' },
  { prop: 'address', label: '地址' },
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
