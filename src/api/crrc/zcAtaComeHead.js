import request from '@/utils/request'

/**
 * #=查询【暂时进境货物查询统计】列表
 */
export function getTempImportGoodsList (params) {
  return request({
    url: '/zc/zcAtaComelist/list/goodsStatis',
    method: 'get',
    params
  })
}

/**
 * #=导出【暂时进境货物查询统计】列表数据
 */
export function exportTempImportGoodsList (data) {
  return request({
    url: '/zc/zcAtaComelist/exportGoodsStatis',
    method: 'post',
    responseType: 'blob',
    data
  })
}

/**
 * #=ATA单证册管理预警提示-进境单证册的到期提醒列表
 */
export function selectAtaComeDateWarning () {
  return request({
    url: '/zc/zcAtaComehead/WarningList',
    method: 'get'
  })
}

/**
 * #=ATA单证册管理预警提示-进境单证册/暂时进境货物的到期提醒-关闭
 */
export function zcAtaComeCloseWarning (data) {
  return request({
    url: `/zc/zcAtaComehead/list/update`,
    method: 'put',
    data
  })
}

/**
 * #=ATA单证册管理预警提示-进境单证册暂时进境货物的到期提醒列表
 */
export function selectAtaComeTempGoodsDateWarning () {
  return request({
    url: '/zc/zcAtaComehead/WarningList',
    method: 'get'
  })
}
