import request from '@/utils/request'

/* #=====企业汇率管理api===== */
const baseUrl = '/sas/sasExchangeRateCop'

/**
 * #=企业汇率管理-列表查询
 * @param data
 */
export function getList (data) {
  return request({
    url: `${baseUrl}/list`,
    method: 'post',
    data
  })
}

/**
 * #=企业汇率管理-查阅
 * @param id
 */
export function getExchangeRateView (id) {
  return request({
    url: `${baseUrl}/list/${id}/view`,
    method: 'get',
  })
}

/**
 * #=企业汇率管理-新增
 * @param data
 */
export function addExchangeRate (data) {
  return request({
    url: `${baseUrl}/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=企业汇率管理-修改企业汇率表
 * @param data
 */
export function updateExchangeRate (data) {
  return request({
    url: `${baseUrl}/list/update`,
    method: 'put',
    data
  })
}

/**
 * #=企业汇率管理-多选删除
 * @param idList
 */
export function deleteByList (idList) {
  return request({
    url: `${baseUrl}/deleteByList?idList=${idList}`,
    method: 'delete'
  })
}

/**
 * #=企业汇率管理-全部删除
 */
export function deleteAll () {
  return request({
    url: `${baseUrl}/deleteAll`,
    method: 'delete'
  })
}

/**
 * #=企业汇率管理-导出Excel
 * @param data
 */
export function exportExcel (data) {
  return request({
    url: `${baseUrl}/list/exportExcel`,
    method: 'post',
    responseType: 'blob',
    data
  })
}

/**
 * #=企业汇率管理-获取人民币日汇率
 * @param data
 */
export function getOneDayExchange (data) {
  return request({
    url: `${baseUrl}/list/getOneDayExchange`,
    method: 'put',
    data
  })
}

/**
 * #=企业汇率管理-取币制下拉并带本月人民币和美元汇率
 * @param dclCurrcd
 */
export function getCurrRateList (dclCurrcd) {
  return request({
    url: `${baseUrl}/getCurrRateList`,
    method: 'get',
    params: {
      dclCurrcd: dclCurrcd
    }
  })
}
