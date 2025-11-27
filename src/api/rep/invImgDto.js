/** 商品料件情况
 * #=商品料件列表导出
 * #=商品料件情况表
 */
import request from '@/utils/request'
import { JsonSerialize } from '@/utils/commonFn'
import { downloadFile } from '@/utils/download'

const BASE_API = process.env.VUE_APP_BASE_API
// const service = '/temp'
const service = ''

/**
 * #=商品料件情况表
 */
export function selectInvImgDtoList (params) {
  return request({
    url: `${service}/rep/invImgDto/selectInvImgDtoList`,
    method: 'post',
    params
  })
}

/**
 * #=商品料件列表导出
 */
export function exportExcel (params) {
  const url = `${service}/rep/invImgDto/list/exportExcel`
  downloadFile(`${BASE_API + url}?${JsonSerialize(params) || ''}`)
}
