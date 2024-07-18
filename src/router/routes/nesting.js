import { ICON_TYPE } from '@/const'
import { processChildren } from '../utils'

const moduleName = 'nesting'

export default [
  {
    path: `/${moduleName}`,
    redirect: `/${moduleName}/router1`,
    name: moduleName,
    meta: {
      title: '嵌套路由',
      icon: 'nesting',
      iconType: ICON_TYPE.SVG,
    },
    children: processChildren(
      [
        {
          baseName: 'router',
          title: '嵌套路由',
          children: [
            {
              baseName: 'router1',
              title: '嵌套路由1',
            },
            {
              baseName: 'router2',
              title: '嵌套路由2',
            },
          ],
        },
      ],
      moduleName,
    ),
  },
]
