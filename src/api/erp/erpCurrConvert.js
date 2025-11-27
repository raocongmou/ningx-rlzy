import request from '@/utils/request'

/* #=====企业币制转换=====# */

/**
 * #=分页查询ErpCurrConvert 列表
 * @param params
 */
export function getErpCurrConvert (params) {
  return request({
    url: '/erp/erpCurrConvert/list',
    method: 'get',
    params
  })
}

/**
 * #=根据id删除ErpCurrConvert
 * @param id
 */
export function deleteErpCurrConvert (id) {
  return request({
    url: `/erp/erpCurrConvert/list/${id}/delete`,
    method: 'delete'
  })
}

/**
 * #=根据id查询ErpCurrConvert
 * @param id
 */
export function viewErpCurrConvert (id) {
  return request({
    url: `/erp/erpCurrConvert/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=新增ErpCurrConvert
 * @param data
 */
export function addErpCurrConvert (data) {
  return request({
    url: `/erp/erpCurrConvert/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=批量删除
 * @param params
 */
export function deleteErpCurrConvertByList (params) {
  return request({
    url: `/erp/erpCurrConvert/list/deleteByList?idList=${params}`,
    method: 'delete',
  })
}

/**
 * #=导入ErpCurrConvert
 * @param importType
 */
export function importErpCurrConvert (data) {
  return request({
    url: `/erp/erpCurrConvert/list/import`,
    method: 'post',
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    data
  })
}

/**
 * #=修改ErpCurrConvert
 * @param data
 */
export function updateErpCurrConvert (data) {
  return request({
    url: `/erp/erpCurrConvert/list/update`,
    method: 'put',
    data
  })
}
