import request from '@/utils/request'
import { downloadFile } from '@/utils/download'

/* #=====专用缴款书=====# */

/**
 * #=分页查询PaymentBook 列表
 * @param params
 */
export function getPaymentBookList (params) {
  return request({
    url: '/sas/sasPaymentBook/list',
    method: 'post',
    params
  })
}

/**
 * #=导入专用缴款书xml
 * @param importType
 */
export function importPaymentBookXml (params) {
  return request({
    url: `/sas/sasPaymentBook/importXml`,
    method: 'post',
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    params
  })
}

/**
 * 导出专用缴款书
 * @param params
 */
export function exportPaymentBookExcel (params) {
  const url = process.env.VUE_APP_BASE_API + `/sas/sasPaymentBook/exportExcel`
  downloadFile({
    url,
    method: 'post',
    params
  })
}

/**
 * #=根据id删除PaymentBook
 * @param id
 */
export function deletePaymentBook (data) {
  return request({
    url: `/sas/sasPaymentBook/deleteByIdList?idList=${data}`,
    method: 'post',
  })
}
