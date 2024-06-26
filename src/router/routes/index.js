import homeRoutes from './home'
import componentsRoutes from './components'
import linkRoutes from './link'

export default [
  ...homeRoutes, // 首页
  ...componentsRoutes, // 组件
  ...linkRoutes, // 链接
]
