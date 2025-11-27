import request from '@/utils/request'
const server = '/pts-web'

// 申报要素查询
export function getList (params) {
  return request({
    url: '/cod_cus/codMerchElement/findByCodeTs',
    method: 'get',
    params
  })
}

// HS编码查询
export function hsCordeData (params) {
  return request({
    url: '/cod_cus/codCusComplex/list',
    method: 'get',
    params
  })
}

// 监管条件
export function licensedocu (params) {
  return request({
    url: 'redis/getDataSource?tableNames=codCusLicensedocu',
    method: 'get',
    params
  })
}

// 报关行客户资料
export function EntList (params) {
  return request({
    url: `${server}/cb/cbEnt/list`,
    method: 'get',
    params
  })
}

// 保存客户资料
export function saveEnt (data) {
  return request({
    url: `${server}/cb/cbEnt/add`,
    method: 'post',
    data
  })
}

// 删除客户资料
export function delEnt (params) {
  return request({
    url: `${server}/cb/cbEnt/delete`,
    method: 'DELETE',
    params
  })
}

// 客户资料用到的公共数据
export function publicData (params) {
  return request({
    url: `${server}/cb/cbEnt/condition`,
    method: 'get',
    params
  })
}
