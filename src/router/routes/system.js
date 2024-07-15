import { ROUTE_ICON_TYPE } from '@/const/router'
import { processChildren } from '../utils'

const moduleName = 'system'

export default [
  {
    path: `/${moduleName}`,
    redirect: `/${moduleName}/modal`,
    name: moduleName,
    meta: {
      title: '系统管理',
      icon: 'system',
      iconType: ROUTE_ICON_TYPE.SVG,
    },
    children: processChildren(
      [
        { baseName: 'log', title: '系统日志' },
        { baseName: 'menu', title: '菜单管理' },
        {
          path: `/${moduleName}/logDetail`,
          name: 'logDetail',
          component: `/${moduleName}/log/detail`,
          meta: {
            title: '日志详情',
            isKeepAlive: true,
            showTitle: false,
            hidden: true,
          },
        },
        { baseName: 'list-card', title: '卡片列表' },
      ],
      moduleName,
    ),
  },
]
