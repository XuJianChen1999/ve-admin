import { processChildren } from '../utils'

const moduleName = 'abnormal'

export default [
  {
    path: `/${moduleName}`,
    redirect: `/${moduleName}/403`,
    name: moduleName,
    meta: {
      title: '异常页面',
      icon: 'Warning',
    },
    children: processChildren(
      [
        { baseName: '403', title: '403', meta: { showTitle: false } },
        { baseName: '404', title: '404', meta: { showTitle: false } },
        { baseName: '500', title: '500', meta: { showTitle: false } },
      ],
      moduleName,
    ),
  },
]
