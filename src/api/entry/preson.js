import request from '@/utils/request'
// 个人信息

// 获取用户信息
export function getInforMation (data) {
  return request({
    url: '/pts-web/cus/getCusInfo',
    method: 'POST',
    data
  })
}

// 保存用户信息
export function saveInforMation (data) {
  return request({
    url: '/pts-web/cus/perfectCusInfo',
    method: 'POST',
    data
  })
}

// 更改账号密码
export function editPassWord (data) {
  return request({
    url: '/pts-web/cus/changeAccountPassword',
    method: 'POST',
    data
  })
}

// 查询IC卡
export function getCard (params) {
  return request({
    url: '/pts-web/cus/icCard/view',
    method: 'get',
    params
  })
}

// 保存IC卡
export function editCard (data) {
  return request({
    url: '/pts-web/cus/saveICInfo',
    method: 'POST',
    data
  })
}
