import homeRoutes from './home'
import componentsRoutes from './components'
import linkRoutes from './link'
import fullPageRoutes from './full-page'

export default [
  ...homeRoutes, // 首页
  ...componentsRoutes, // 组件
  ...linkRoutes, // 链接
  ...fullPageRoutes, // 全屏页面
]
