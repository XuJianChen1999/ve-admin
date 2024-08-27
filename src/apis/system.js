import request from '@/app/request'

// 获取部门列表
export function getDepartmentList() {
  return request({
    url: '/system/getDepartments',
  })
}
