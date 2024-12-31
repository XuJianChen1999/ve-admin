import homeRoutes from './modules/home'
import componentsRoutes from './modules/components'
import linkRoutes from './modules/link'
import fullPageRoutes from './modules/full-page'
import nestingRoutes from './modules/nesting'
import systemRoutes from './modules/system'
import excelRoutes from './modules/excel'
import featureRoutes from './modules/feature'
import aboutRoutes from './modules/about'
import overflowRoutes from './modules/overflow'
import abnormalRoutes from './modules/abnormal'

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
