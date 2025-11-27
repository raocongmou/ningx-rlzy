import request from '@/utils/request'

/**
 * 查询征税统计列表
 */
export function getentryHeadCusTaxList (params) {
  return request({
    url: '/entry/entry/entryHeadCus/list/tax',
    method: 'get',
    params,
  })
}

export function getentryHeadCusTaxListWarning (params) {
  return request({
    url: '/entry/entry/entryHeadCus/list/tax/warning',
    method: 'get',
    params,
  })
}

export function getentryHeadCusTaxListExport (params) {
  return request({
    url: '/entry/entry/entryHeadCus/list/tax/export',
    method: 'get',
    params,
    responseType: 'blob'
  })
}

export function pushSasSpl (oid) {
  return request({
    url: '/sas/sasSpl/pushSasSpl?oid=' + oid,
    method: 'get',
  })
}

export function exportZcJmsGoodsInList () {
  return request({
    url: '/sas/sasSpl/pushSasSpl?oid=',
    method: 'get',
  })
}

export function updateSetting (data) {
  return request({
    url: '/sas/sasSpl/warningSetting/list/update',
    method: 'post',
    data,
  })
}

export function insertSetting (data) {
  return request({
    url: '/sas/sasSpl/warningSetting/list/add',
    method: 'post',
    data,
  })
}

export function sasSplWarningSetting () {
  return request({
    url: '/sas/sasSpl/warningSetting/listByInputCopNo',
    method: 'get',
  })
}
