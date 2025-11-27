import request from '@/utils/request'

const baseUrl = '/sas/sasDocManagement'

export function getList (params) {
  return request({
    url: `${baseUrl}/list`,
    params
  })
}

export function docSync (params) {
  return request({
    url: `${baseUrl}/sync`,
    method: 'post',
    params
  })
}

export function docExport (data) {
  return request({
    url: `${baseUrl}/export`,
    method: 'post',
    responseType: 'blob',
    data
  })
}

export function docDownload (params) {
  return request({
    url: `${baseUrl}/download`,
    method: 'get',
    params,
    responseType: 'blob'
  })
}
export function docDownloadEnt (params) {
  return request({
    url: `${baseUrl}/download/ent`,
    method: 'get',
    params,
    responseType: 'blob'
  })
}

export function viewPdf (oid) {
  return request({
    url: `/sas/sasDocManagement/${oid}/previewPDF`,
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    },
    blobFormat: 'objectURL',
    responseType: 'blob'
  })
}

export function previewPDFById (oid) {
  return request({
    url: `/sas/sasDocManagement/${oid}/preview`,
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    },
    blobFormat: 'objectURL',
    responseType: 'blob'
  })
}

export function ocr (oid, seqNo, edocCode) {
  return request({
    url: `/sas/sasDocManagement/ocr`,
    headers: {
      'Content-Type': 'application/json'
    },
    method: 'post',
    data: {
      oid,
      seqNo,
      edocCode
    },
  })
}

/**
 * #=根据id查询SasDocManagement
 * @param id
 */
export function viewSasDocManagement (id) {
  return request({
    url: `${baseUrl}/list/${id}/view`,
    method: 'get'
  })
}
/**
 * #=新增SasDocManagement
 * @param data
 */
export function addSasDocManagement (data) {
  return request({
    url: `${baseUrl}/list/add`,
    method: 'post',
    data,
  })
}

/**
 * #=新增SasDocManagement
 * @param data
 */
export function addSasDocManagementDeclare (data) {
  return request({
    url: `${baseUrl}/list/add/declare`,
    method: 'post',
    data,
  })
}

/**
 * #=修改SasDocManagement
 * @param data
 */
export function updateSasDocManagement (data) {
  return request({
    url: `${baseUrl}/list/update`,
    method: 'put',
    data,
  })
}

/**
 * #=批量删除SasDocManagement
 * @param idList
 */
export function deleteSasDocManagement (idList) {
  return request({
    url: `${baseUrl}/list/deleteByList`,
    method: 'delete',
    params: {
      idList,
    },
  })
}

/**
 * #=批量删除SasDocManagement
 * @param idList
 */
export function deleteSasDocManagementTab (idList) {
  return request({
    url: `${baseUrl}/list/deleteByList/tab`,
    method: 'delete',
    params: {
      idList,
    },
  })
}

/**
 * #=根据id查询SasDocManagement
 * @param id
 */
export function selectSasDocManagementById (id) {
  return request({
    url: `${baseUrl}/list/${id}/view`,
    method: 'get',
  })
}
