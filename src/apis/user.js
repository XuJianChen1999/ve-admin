import request from '@/app/request'

// 获取用户列表
export function getUserList() {
  return request({
    url: '/user/getUsers',
    text: '获取用户列表',
    tips: '获取成功',
  })
}
