import request from '@/utils/request'

/**
 * #=分页查询codCusCmplexComparison 列表
 * @param params
 */
export function selectCodCusComplexComparisonList (params) {
  return request({
    url: '/erp/codCusComplexComparison/list',
    method: 'get',
    params
  })
}

/**
 * #=导出codCusCmplexComparison
 * @param {object} params
 */
export function exportCodCusComplexComparison (params) {
  return request({
    url: '/erp/codCusComplexComparison/list/exportCodCusComplexComparisonExcel',
    method: 'get',
    responseType: 'blob',
    params
  })
}
