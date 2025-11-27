import request from '@/utils/request'

/* #=====企业币制转换=====# */

/**
 * #=分页查询ErpCurrConvert 列表
 * @param params
 */
export function getErpUnitcdConvert (params) {
  return request({
    url: '/erp/erpUnitcdConvert/list',
    method: 'get',
    params
  })
}

/**
 * #=根据id删除ErpCurrConvert
 * @param id
 */
export function deleteErpUnitcdConvert (id) {
  return request({
    url: `/erp/erpUnitcdConvert/list/${id}/delete`,
    method: 'delete'
  })
}

/**
 * #=根据id查询ErpCurrConvert
 * @param id
 */
export function viewErpUnitcdConvert (id) {
  return request({
    url: `/erp/erpUnitcdConvert/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=新增ErpCurrConvert
 * @param data
 */
export function addErpUnitcdConvert (data) {
  return request({
    url: `/erp/erpUnitcdConvert/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=批量删除
 * @param params
 */
export function deleteErpUnitcdConvertByList (params) {
  return request({
    url: `/erp/erpUnitcdConvert/list/deleteByList?idList=${params}`,
    method: 'delete',
  })
}

/**
 * #=导入ErpCurrConvert
 * @param importType
 */
export function importErpUnitcdConvert (data) {
  return request({
    url: `/erp/erpUnitcdConvert/list/import`,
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
export function updateErpUnitcdConvert (data) {
  return request({
    url: `/erp/erpUnitcdConvert/list/update`,
    method: 'put',
    data
  })
}
