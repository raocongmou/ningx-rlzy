import request from '@/utils/request'

export function getSasNxList (params) {
  return request({
    url: `/sas/sasNxList/list`,
    method: 'get',
    params
  })
}

/**
 * 批量删除
 * @param idList
 */
export function deleteSasListByList (idList) {
  return request({
    url: `/sas/sasNxList/list/deleteByList?idList=${idList}`,
    method: 'delete',
  })
}

/**
 * excel导入路径
 * @returns {string}
 */
export function getImportUrl () {
  return process.env.VUE_APP_BASE_API + '/sas/sasNxList/list/import'
}

export function selectById (oid) {
  return request({
    url: `/sas/sasNxList/list/${oid}/view`,
    method: 'get',
  })
}

export function insert (data) {
  return request({
    url: `/sas/sasNxList/list/add`,
    method: 'post',
    data,
  })
}

/**
 * 申请单批量添加
 * @param data
 */
export function insertBatch (data) {
  return request({
    url: `/sas/sasNxList/list/insertBatch`,
    method: 'post',
    data,
  })
}

export function update (data) {
  return request({
    url: `/sas/sasNxList/list/update`,
    method: 'post',
    data,
  })
}

/**
 * 导出excel
 * @param data
 */
export function exportSasNxList (seqNo) {
  return request({
    url: `/sas/sasNxList/exportSasNxList?seqNo=${seqNo}`,
    method: 'post',
  })
}
