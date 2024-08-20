/*
 * @Author: Xujianchen
 * @Date: 2024-07-29 16:44:55
 * @LastEditors: xujianchen
 * @LastEditTime: 2024-08-20 10:20:49
 * @Description:
 */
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
        { baseName: 'signature', title: '签名板' },
        { baseName: 'watermark', title: '水印', meta: { showTitle: false } },
        { baseName: 'pdf', title: 'pdf', meta: { showTitle: false } },
        { baseName: 'directives', title: '指令' },
        { baseName: 'draggable', title: '拖拽' },
        { baseName: 'json-editor', title: 'json编辑器' },
        { baseName: 'slide-verify', title: '滑动验证' },
        { baseName: 'barcode', title: '条形码' },
      ],
      moduleName,
    ),
  },
]
