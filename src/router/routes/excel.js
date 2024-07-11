import { ROUTE_ICON_TYPE } from '@/const/router'
import { processChildren } from '../utils'

const moduleName = 'excel'

export default [
  {
    path: `/${moduleName}`,
    redirect: `/${moduleName}/exportExcel`,
    name: moduleName,
    meta: {
      title: 'excel',
      icon: 'excel',
      iconType: ROUTE_ICON_TYPE.SVG,
    },
    children: processChildren(
      [
        { baseName: 'export-excel', title: '导出 excel' },
        { baseName: 'export-selected', title: '导出 已选择' },
        { baseName: 'export-multi-header', title: '导出 多级表头' },
        { baseName: 'upload-excel', title: '上传excel' },
      ],
      moduleName,
    ),
  },
]
