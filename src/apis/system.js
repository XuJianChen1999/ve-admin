import request from '@/app/request'

// 获取部门列表
export function getDepartmentList() {
  return request({
    url: '/system/getDepartments',
    options: {
      loading: false,
    },
  })
}

// 获取路由菜单
export function getRouteMenus() {
  return request({
    url: '/system/menus',
    loading: false,
  })
}

// 获取系统配置信息
export function getSystemConfig() {
  return request({
    url: '/system/config',
  })
}
