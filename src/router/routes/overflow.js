import { processChildren } from '../utils'

const moduleName = 'overflow'

export default [
  {
    path: `/${moduleName}`,
    redirect: `/${moduleName}/menu`,
    name: moduleName,
    meta: {
      title: '目录超出显示tooltip文字提示哈哈哈哈哈',
    },
    children: processChildren([
      { baseName: 'menu', title: '目录超出显示tooltip文字提示哦哦哦哦哦' },
    ]),
  },
]
