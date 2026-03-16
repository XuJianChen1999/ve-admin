import { saveAs } from 'file-saver'
// import { utils, write, SSF } from 'xlsx'
import { ElMessage } from 'element-plus'
import JSZip from 'jszip'

interface Workbook {
  SheetNames: string[]
  Sheets: Record<string, any>
}

interface WorkbookConstructor {
  new (): Workbook
}

export interface ExportOptions {
  multiHeader?: string[][]
  header?: string[]
  data?: any[][]
  filename?: string
  merges?: string[]
  autoWidth?: boolean
  bookType?: 'xlsx' | 'xls' | 'csv' | 'txt'
}

const loadXLSX = async () => {
  const XLSX = await import('xlsx')
  return XLSX
}

const dataNum = (v: string, date1904?: boolean): number => {
  if (date1904) v += 1462
  const epoch = Date.parse(v)
  const base = Date.UTC(1899, 11, 30)

  return (epoch - base) / (24 * 60 * 60 * 1000)
}

const sheet_from_array_of_arrays = async (data: any[][], _opts?: any) => {
  const xlsx = await loadXLSX()
  const { utils, SSF } = xlsx
  var ws: Record<string, any> = {}
  var range = {
    s: {
      c: 10000000,
      r: 10000000,
    },
    e: {
      c: 0,
      r: 0,
    },
  }
  for (var R = 0; R != data.length; ++R) {
    for (var C = 0; C != data[R]?.length; ++C) {
      if (range.s.r > R) range.s.r = R
      if (range.s.c > C) range.s.c = C
      if (range.e.r < R) range.e.r = R
      if (range.e.c < C) range.e.c = C
      var cell: any = {
        v: data[R]?.[C],
      }
      if (cell.v == null) continue
      var cell_ref = utils.encode_cell({
        c: C,
        r: R,
      })

      if (typeof cell.v === 'number') cell.t = 'n'
      else if (typeof cell.v === 'boolean') cell.t = 'b'
      else if (cell.v instanceof Date) {
        cell.t = 'n'
        cell.z = SSF._table[14]
        cell.v = dataNum(cell.v)
      } else cell.t = 's'

      ws[cell_ref] = cell
    }
  }
  if (range.s.c < 10000000) ws['!ref'] = utils.encode_range(range)
  return ws
}

const Workbook: WorkbookConstructor = function (this: Workbook) {
  if (!(this instanceof (Workbook as any))) return new (Workbook as any)()

  this.SheetNames = []
  this.Sheets = {}
} as any

const s2ab = (s: string) => {
  var buf = new ArrayBuffer(s.length)
  var view = new Uint8Array(buf)
  for (var i = 0; i != s.length; ++i) view[i] = s.charCodeAt(i) & 0xff
  return buf
}

export const exportDataToZip = (
  th: string[],
  jsonData: any[],
  txtName?: string,
  zipName?: string
) => {
  const zip = new JSZip()
  const txt_name = txtName || 'file'
  const zip_name = zipName || 'file'
  const data = jsonData
  let txtData = `${th}\r\n`
  data.forEach((row) => {
    let tempStr = ''
    tempStr = row.toString()
    txtData += `${tempStr}\r\n`
  })
  zip.file(`${txt_name}.txt`, txtData)
  zip
    .generateAsync({
      type: 'blob',
    })
    .then(
      (blob) => {
        saveAs(blob, `${zip_name}.zip`)
      },
      (err) => {
        console.error(err)
        ElMessage.error('导出失败')
      }
    )
}

export const export_json_to_excel = async ({
  multiHeader = [],
  header,
  data,
  filename,
  merges = [],
  autoWidth = true,
  bookType = 'xlsx',
}: ExportOptions) => {
  /* original data */
  filename = filename || 'excel-list'
  data = [...(data || [])]
  data.unshift(header || [])

  const xlsx = await loadXLSX()
  const { utils, write } = xlsx

  for (let i = multiHeader.length - 1; i > -1; i--) {
    data.unshift(multiHeader[i] || [])
  }

  var ws_name = 'SheetJS'
  var wb = new Workbook(),
    ws: Record<string, any> = await sheet_from_array_of_arrays(data)

  if (merges.length > 0) {
    if (!ws['!merges']) ws['!merges'] = []
    merges.forEach((item) => {
      ws['!merges'].push(utils.decode_range(item))
    })
  }

  if (autoWidth) {
    /*设置worksheet每列的最大宽度*/
    const colWidth = data.map((row) =>
      row.map((val) => {
        /*先判断是否为null/undefined*/
        if (val == null) {
          return {
            wch: 10,
          }
        } else if (val.toString().charCodeAt(0) > 255) {
          /*再判断是否为中文*/
          return {
            wch: val.toString().length * 2,
          }
        } else {
          return {
            wch: val.toString().length,
          }
        }
      })
    )
    /*以第一行为初始值*/
    let result = colWidth[0]!
    for (let i = 1; i < colWidth.length; i++) {
      for (let j = 0; j < colWidth?.[i]!.length; j++) {
        if (result[j]?.wch !== undefined && colWidth[i]?.[j]?.wch !== undefined) {
          result[j]!.wch = Math.max(result[j]!.wch, colWidth[i]?.[j]!.wch)
        }
      }
    }
    ws['!cols'] = result
  }

  /* add worksheet to workbook */
  wb.SheetNames.push(ws_name)
  wb.Sheets[ws_name] = ws

  var wbout = write(wb, {
    bookType,
    bookSST: false,
    type: 'binary',
  })
  saveAs(
    new Blob([s2ab(wbout)], {
      type: 'application/octet-stream',
    }),
    `${filename}.${bookType}`
  )
}
