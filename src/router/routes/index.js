import homeRoutes from './home'
import componentsRoutes from './components'
import linkRoutes from './link'
import fullPageRoutes from './full-page'
import nestingRoutes from './nesting'
import systemRoutes from './system'

export default [
  ...homeRoutes, // 首页
  ...componentsRoutes, // 组件
  ...systemRoutes, // 系统
  ...linkRoutes, // 链接
  ...nestingRoutes, // 嵌套路由
  ...fullPageRoutes, // 全屏页面
]
