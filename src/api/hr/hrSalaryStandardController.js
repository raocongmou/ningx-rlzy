import request from '@/utils/request'

const baseURL = '/tscp-enterprise/salaryStandard'
export function addSalaryStandard(data) {
  return request({
    url: `${baseURL}/add`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    data
  })
}

export function updateSalaryStandard(data) {
  return request({
    url: `${baseURL}/update`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    data
  })
}

export function getSalaryStandardList(data) {
  return request({
    url: `${baseURL}/list`,
    method: 'post',
    data
  })
}
export function getSalaryStandardLists(salaryType) {
  return request({
    url: `${baseURL}/getSalaryStandardList?salaryType=${salaryType}`,
    method: 'post',
  })
}

// 详情
export function getSalaryStandardInfo(params) {
  return request({
    url: '/tscp-enterprise/salaryStandard/salaryStandardInfo',
    method: 'post',
    params
  })
}
export function delSalaryStandard(data) {
  return request({
    url: `${baseURL}/delete`,
    method: 'post',
    data
  })
}
export function deleteSalaryStandardList(idList) {
  return request({
    url: '/tscp-enterprise/salaryStandard/deleteByList',
    method: 'delete',
    params: {
      idList
    },
  })
}
export function getPostList(params) {
  return request({
    url: '/tscp-enterprise/post/postList',
    method: 'get',
    params
  })
}
