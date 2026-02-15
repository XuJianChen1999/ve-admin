<template>
  <input
    ref="inputRef"
    class="excel-upload__input"
    type="file"
    accept=".xlsx, .xls"
    @change="handleClick"
  />
  <div
    class="excel-upload__drop flex"
    @drop="handleDrop"
    @dragover="handleDragover"
    @dragenter="handleDragover"
  >
    <span>拖拽到此处上传</span>
    <el-button :loading="loading" type="primary" @click="handleUpload"> 点击上传excel </el-button>
  </div>
</template>

<script setup lang="ts">
import { read, utils } from 'xlsx'
import { message } from '@/app/message'
import { isExcel } from '@/utils/regexp'

export interface ExcelData {
  header: string[] | null
  results: any[] | null
}

export interface UploadProps {
  beforeUpload?: (file: File) => boolean
  onSuccess?: (data: ExcelData) => void
}

const props = defineProps<UploadProps>()

const inputRef = ref<HTMLInputElement | null>(null)
const loading = ref<boolean>(false)
const excelData = ref<ExcelData>({
  header: null,
  results: null,
})

const handleDrop = (e: DragEvent) => {
  e.stopPropagation()
  e.preventDefault()
  if (loading.value) return

  const files = e.dataTransfer?.files
  if (files?.length !== 1) {
    return message.error('只支持上传一个文件')
  }

  const rawFile = files[0]!
  if (!isExcel(rawFile.name)) {
    return message.error('只支持上传 .xlsx, .xls, .csv后缀类型的文件')
  }
  upload(rawFile)
  e.stopPropagation()
  e.preventDefault()
}

const handleDragover = (e: DragEvent) => {
  e.stopPropagation()
  e.preventDefault()
  if (e.dataTransfer) {
    e.dataTransfer.dropEffect = 'copy'
  }
}

const handleUpload = () => {
  inputRef.value?.click()
}

const handleClick = (e: Event) => {
  const files = (e.target as HTMLInputElement).files
  const rawFile = files?.[0]
  if (!rawFile) return
  upload(rawFile)
}

const upload = (rawFile: File) => {
  // FIXME: can't select the same excel
  inputRef.value = null
  const beforeUpload = props.beforeUpload
  if (!beforeUpload) {
    readerData(rawFile)
    return
  }
  const before = beforeUpload(rawFile)
  before && readerData(rawFile)
}

const readerData = (rawFile: File) => {
  message.success(`文件名是：${rawFile.name}`)
  loading.value = true
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const data = e.target?.result
      const workbook = read(data, { type: 'array' })
      const firstSheetName = workbook.SheetNames[0]
      const worksheet = workbook.Sheets[firstSheetName!]
      const header = getHeaderRow(worksheet)
      const results = utils.sheet_to_json(worksheet!)
      generateData({ header, results })
      loading.value = false
      resolve(true)
    }
    reader.readAsArrayBuffer(rawFile)
  })
}

const getHeaderRow = (sheet: any) => {
  const headers = []
  const range = utils.decode_range(sheet['!ref'])
  let C
  const R = range.s.r
  /* start in the first row */
  for (C = range.s.c; C <= range.e.c; ++C) {
    /* walk every column in the range */
    const cell = sheet[utils.encode_cell({ c: C, r: R })]
    /* find the cell in the first row */
    let hdr = 'UNKNOWN ' + C // <-- replace with your desired default
    if (cell && cell.t) hdr = utils.format_cell(cell)
    headers.push(hdr)
  }
  return headers
}

const generateData = ({ header, results }: ExcelData) => {
  const onSuccess = props.onSuccess
  excelData.value = { header, results }
  onSuccess && onSuccess({ header, results })
}
</script>

<style scoped lang="scss">
.excel-upload {
  &__input {
    display: none;
    z-index: -9999;
  }
  &__drop {
    justify-content: center;
    flex-direction: column;
    border: 1px dashed var(--el-border-color);
    height: 160px;
    margin: 0 auto 20px;
    font-size: 24px;
    border-radius: var(--el-border-radius-base);
    text-align: center;
    color: var(--el-text-color-placeholder);
    position: relative;
    cursor: pointer;
    &:hover {
      border: 1px dashed var(--el-color-primary);
    }
    span {
      margin-bottom: 15px;
    }
  }
}
</style>
