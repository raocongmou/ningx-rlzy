import request from '@/utils/request'

/* #=====人民币日汇率中间价api===== */
const baseUrl = '/sas/sasExchangeRate'

/**
 * #=人民币日汇率中间价列表查询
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
 * #=人民币日汇率中间价列表-手动抓取汇率
 * @param data
 */
export function downByHand (data) {
  return request({
    url: `${baseUrl}/list/downByHand`,
    method: 'post',
    data
  })
}

/**
 * #=人民币日汇率中间价列表-导出Excel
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
