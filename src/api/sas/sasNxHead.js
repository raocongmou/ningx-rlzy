import request from '@/utils/request'

export function getSasNxHeadList (params) {
  return request({
    url: `/sas/SasNxHead/list`,
    method: 'get',
    params,
  })
}

export function deleteSasNxHeadByList (idList) {
  return request({
    url: `/sas/SasNxHead/list/deleteByList?idList=${idList}`,
    method: 'delete',
  })
}

export function deleteSasNxHeadById (oid) {
  return request({
    url: `/sas/SasNxHead/list/delete?oid=${oid}`,
    method: 'delete',
  })
}

export function updateSasNxHeadByOid (data) {
  return request({
    url: `/sas/SasNxHead/list/update`,
    method: 'post',
    data,
  })
}

export function viewSasNxHead (oid) {
  return request({
    url: `/sas/SasNxHead/list/${oid}/view`,
    method: 'get',
  })
}

/**
 * 获取手账册下拉数据
 * @param data
 */
export function getPurtuceNoDropDown (userType) {
  return request({
    url: `sas/SasNxHead/purtuceNoDropDown?userType=${userType}`,
    method: 'get',
  })
}

/**
 * 内销表头新增
 * @param data
 */
export function insertSasNxHead (data) {
  return request({
    url: `/sas/SasNxHead/list/add`,
    method: 'post',
    data,
  })
}
