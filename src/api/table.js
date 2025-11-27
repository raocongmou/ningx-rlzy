import request from '@/utils/request'

export function getList (params) {
  return request({
    url: '/table/list',
    method: 'get',
    params
  })
}
export function getTableList () {
  return request({
    url: '/demo/tabeData',
    method: 'get'
  })
}
