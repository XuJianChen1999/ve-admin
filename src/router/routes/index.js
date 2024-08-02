import homeRoutes from './home'
import componentsRoutes from './components'
import linkRoutes from './link'
import fullPageRoutes from './full-page'
import nestingRoutes from './nesting'
import systemRoutes from './system'
import excelRoutes from './excel'
import featureRoutes from './feature'
import aboutRoutes from './about'
import overflowRoutes from './overflow'
import abnormalRoutes from './abnormal'

export default [
  ...homeRoutes, // 首页
  ...componentsRoutes, // 组件
  ...featureRoutes, // 功能
  ...systemRoutes, // 系统
  ...linkRoutes, // 链接
  ...excelRoutes, // excel
  ...nestingRoutes, // 嵌套路由
  ...abnormalRoutes, // 异常页面
  ...fullPageRoutes, // 全屏页面
  ...aboutRoutes,
  ...overflowRoutes,
]
