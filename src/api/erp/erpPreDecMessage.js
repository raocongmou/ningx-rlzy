import request from '@/utils/request'

/**
 * #=分页查询往来企业编码
 * @param data
 */
export function selectErpPreDecMessageList (data) {
  return request({
    url: '/erp/erpPreDecMessage/list',
    method: 'post',
    data
  })
}

/**
 * #=根据id查询往来企业编码
 * @param id
 */
export function selectErpPreDecMessageById (id) {
  return request({
    url: `/erp/erpPreDecMessage/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=新增往来企业编码
 * @param data
 */
export function addErpPreDecMessage (data) {
  return request({
    url: '/erp/erpPreDecMessage/list/add',
    method: 'post',
    data
  })
}

/**
 * #=修改往来企业编码
 * @param data
 */
export function updateErpPreDecMessage (data) {
  return request({
    url: '/erp/erpPreDecMessage/list/update',
    method: 'put',
    data
  })
}

/**
 * #=批量删除往来企业编码
 * @param idList
 */
export function deleteErpPreDecMessageByList (idList) {
  return request({
    url: '/erp/erpPreDecMessage/list/deleteByList',
    method: 'delete',
    params: {
      idList
    }
  })
}

/**
 * #=导入
 * @param idList
 */
export function getErpPreDecMessageImportUrl (idList) {
  return process.env.VUE_APP_BASE_API + '/erp/erpPreDecMessage/import'
}

/**
 * #=导出
 * @param oid
 */
export function exportExcel (oid) {
  return request({
    url: '/erp/erpPreDecMessage/list/outputExcel',
    method: 'post',
    responseType: 'blob',
    params: {
      oid
    }
  })
}
