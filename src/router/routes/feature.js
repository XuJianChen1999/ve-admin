import { ICON_TYPE } from '@/const'
import { processChildren } from '../utils'

const moduleName = 'feature'

export default [
  {
    path: `/${moduleName}`,
    redirect: `/${moduleName}/print`,
    name: moduleName,
    meta: {
      title: '功能',
      icon: 'feat',
      iconType: ICON_TYPE.SVG,
    },
    children: processChildren(
      [
        { baseName: 'print', title: '打印' },
        { baseName: 'qrcode', title: '二维码' },
      ],
      moduleName,
    ),
  },
]
