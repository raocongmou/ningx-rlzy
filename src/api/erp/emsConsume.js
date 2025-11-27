import request from '@/utils/request'

/**
 * 取账册内部企业编号
 */
export function selectEmsEtpsPreentNoList () {
  return request({
    url: '/ems/emsPutrecBsc/list/selectEmsEtpsPreentNoList',
    method: 'get'
  })
}

/**
 * #=分页查询getDiffEmsUcnsDt 列表
 * @param params
 */
export function getDiffEmsUcnsDt (params) {
  return request({
    url: '/erp/erpPreUcnsDt/list/getDiffEmsUcnsDt',
    method: 'get',
    params
  })
}

/**
 * #=导出BOM单耗差异
 * @param params
 */
export function exportCheckImgExgHscodeExcel (params) {
  return request({
    url: '/erp/erpPreUcnsDt/list/exportCheckImgExgHscodeExcel',
    method: 'get',
    responseType: 'blob',
    params
  })
}
