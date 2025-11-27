import request from '@/utils/request'

const baseUrl = '/tscp-enterprise/employee/change'
// 新增
export function addChange(data) {
  return request({
    url: `${baseUrl}/add`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    data
  })
}
// 详情
export function getEmployeeChangeInfo(params) {
  return request({
    url: `${baseUrl}/employeeChangeInfo`,
    method: 'post',
    params
  })
}
// 删除
export function delChange(params) {
  return request({
    url: `${baseUrl}/delete`,
    method: 'post',
    params
  })
}
export function getList (params) {
  return request({
    url: `${baseUrl}/list`,
    method: 'post',
    params
  })
}

// 按名称查用户列表
export function updateChange(data) {
  return request({
    url: `${baseUrl}/update`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    data
  })
}