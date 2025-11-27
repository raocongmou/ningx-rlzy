import request from '@/utils/request'

const baseUrl = '/tscp-enterprise/news'
// 新增
export function addNews(data) {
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
export function getNewsInfo(params) {
  return request({
    url: `${baseUrl}/newsInfo`,
    method: 'get',
    params//id
  })
}
// 删除
export function delNews(id) {
  return request({
    url: `${baseUrl}/delete?id=${id}`,
    method: 'post',
  })
}
export function getList (params) {
  return request({
    url: `${baseUrl}/list`,
    method: 'get',
    params
  })
}
export function getNewsList (params) {
  return request({
    url: `${baseUrl}/getNewsList`,
    method: 'get',
    params
  })
}

// 按名称查用户列表
export function updateNews(data) {
  return request({
    url: `${baseUrl}/update`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    data
  })
}
// 公告-批量发布
export function publishList(idList) {
  return request({
    url: `${baseUrl}/publishList?idList=${idList}`,
    method: 'post',
  })
}
// 公告-批量取消发布
export function unPublishList(idList) {
  return request({
    url: `${baseUrl}/unPublishList?idList=${idList}`,
    method: 'post',
  })
}