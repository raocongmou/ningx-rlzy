import request from '@/utils/request'

/* #=====企业币制转换=====# */

/**
 * #=分页查询ErpCurrConvert 列表
 * @param params
 */
export function getErpNatcdConvert (params) {
  return request({
    url: '/erp/erpNatcdConvert/list',
    method: 'get',
    params
  })
}

/**
 * #=根据id删除ErpCurrConvert
 * @param id
 */
export function deleteErpNatcdConvert (id) {
  return request({
    url: `/erp/erpNatcdConvert/list/${id}/delete`,
    method: 'delete'
  })
}

/**
 * #=根据id查询ErpCurrConvert
 * @param id
 */
export function viewErpNatcdConvert (id) {
  return request({
    url: `/erp/erpNatcdConvert/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=新增ErpCurrConvert
 * @param data
 */
export function addErpNatcdConvert (data) {
  return request({
    url: `/erp/erpNatcdConvert/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=批量删除
 * @param params
 */
export function deleteErpNatcdConvertByList (params) {
  return request({
    url: `/erp/erpNatcdConvert/list/deleteByList?idList=${params}`,
    method: 'delete',
  })
}

/**
 * #=导入ErpCurrConvert
 * @param importType
 */
export function importErpNatcdConvert (data) {
  return request({
    url: `/erp/erpNatcdConvert/list/import`,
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
export function updateErpNatcdConvert (data) {
  return request({
    url: `/erp/erpNatcdConvert/list/update`,
    method: 'put',
    data
  })
}
