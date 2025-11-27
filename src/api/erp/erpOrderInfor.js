import request from '@/utils/request'
import { downloadFile } from '@/utils/download'

/* #=====订单管理=====# */

/**
 * #=分页查询订单列表
 * @param data
 */

export function orderInfoList (data) {
  return request({
    url: '/erp/orderInfo/list',
    method: 'post',
    data
  })
}

/**
 * #=新增订单
 * @param data
 */

export function orderInfoAdd (data) {
  return request({
    url: '/erp/orderInfo/list/add',
    method: 'post',
    data
  })
}

/**
 * #=修改订单
 * @param data
 */

export function orderInfoEdit (data) {
  return request({
    url: '/erp/orderInfo/list/update',
    method: 'put',
    data
  })
}

/**
 * #=批量删除订单
 * @param data
 */

export function orderInfoDelect (data) {
  return request({
    url: `/erp/orderInfo/list/deleteByList`,
    method: 'delete',
    data: {
      idList: data
    }
  })
}

/**
 * #=导出订单
 * @param {Object} params
 */

export function orderInfoExport (params) {
  const url = process.env.VUE_APP_BASE_API + `/erp/orderInfo/list/exportExcel`
  let options = {
    url,
    params
  }
  downloadFile(options)
}

/**
 * #=批量删除订单
 * @param data
 */

export function orderInfoBuild (data, models) {
  return request({
    url: `/erp/orderEml/list/choooseOrderToGenerate?orderInfoList=${data}&emlType=${models}`,
    method: 'get',
  })
}

/**
 * #=订单计算
 * @param data
 */

export function orderInfoCalc (data) {
  return request({
    url: `/erp/orderInfo/list/calculate?idList=${data}`,
    method: 'post',
  })
}

/* #=====订单单损耗资料=====# */

/**
 * #=分页查询订单单损耗资料列表
 * @param data
 */

export function orderLossList (data) {
  return request({
    url: '/erp/orderUcnsDt/list',
    method: 'post',
    data
  })
}

/**
 * #=获取订单编号下拉
 * @param id
 */
export function orderLossNum () {
  return request({
    url: `/erp/orderInfo/list/getEtpsPreentNo`,
    method: 'get'
  })
}

/**
 * #=根据料号查询料件/成品信息
 * @param params
 */
export function orderLossGdsInfo (params) {
  return request({
    url: `/erp/orderUcnsDt/list/getGoodsTenByGno`,
    method: 'get',
    params
  })
}

/**
 * #=查询料件信息
 * @param params
 */
export function orderLossMtpsInfo (params) {
  return request({
    url: `/erp/orderUcnsDt/list/getGoodsTenByMtno`,
    method: 'get',
    params
  })
}

/**
 * #=新增订单单损耗资料
 * @param data
 */

export function orderLossoAdd (data) {
  return request({
    url: '/erp/orderUcnsDt/list/add',
    method: 'post',
    data
  })
}

/**
 * #=修改订单单损耗资料
 * @param data
 */

export function orderLossEdit (data) {
  return request({
    url: '/erp/orderUcnsDt/list/update',
    method: 'put',
    data
  })
}

/**
 * #=批量删除订单单损耗资料
 * @param data
 */

export function orderLossDelect (data) {
  return request({
    url: `/erp/orderUcnsDt/list/deleteByList`,
    method: 'delete',
    data: {
      idList: data
    }
  })
}

/**
 * #=导出订单
 * @param {Object} params
 */

export function orderLossExport (params) {
  const url = process.env.VUE_APP_BASE_API + `/erp/orderUcnsDt/list/exportExcel`
  let options = {
    url,
    params
  }
  downloadFile(options)
}

/* #=====手册关联订单=====# */

/**
 * #=企业预录入编号下拉
 * @param params
 */

export function orderHandetps () {
  return request({
    url: `/npts/getEtpsPreentNo`,
    method: 'get',
  })
}

/**
 * #=分页查询手册关联列表
 * @param data
 */

export function orderHandList (data) {
  return request({
    url: '/erp/orderEml/list',
    method: 'post',
    data
  })
}

/**
 * #=根据订单编号+成品料号查询订单资料
 * @param params
 */

export function orderHandzlInfor (params) {
  return request({
    url: '/erp/orderEml/list/getOrderInfo',
    method: 'get',
    params
  })
}

/**
 * #=新增手册关联订单
 * @param data
 */

export function orderHandAdd (data) {
  return request({
    url: '/erp/orderEml/list/add',
    method: 'post',
    data
  })
}

/**
 * #=修改手册关联订单
 * @param data
 */

export function orderHandEdit (data) {
  return request({
    url: '/erp/orderEml/list/update',
    method: 'put',
    data
  })
}
/**
 * #=批量删除手册关联订单
 * @param data
 */

export function orderHandDelect (data) {
  return request({
    url: `/erp/orderEml/list/deleteByList`,
    method: 'delete',
    data: {
      idList: data
    }
  })
}

/**
 * #=导出手册关联订单
 * @param {Object} params
 */

export function orderHandExport (params) {
  const url = process.env.VUE_APP_BASE_API + `/erp/orderEml/list/exportExcel`
  let options = {
    url,
    params
  }
  downloadFile(options)
}

/**
 * #=企业手册关联下拉
 * @param params
 */

export function orderHandCalc (params) {
  return request({
    url: `/erp/orderEml/list/chooseEtpsNoToGenerate`,
    method: 'get',
    params
  })
}

/* #=====核注清单关联订单=====# */

/**
 * #=核注清单下拉
 * @param params
 */

export function orderCheckSelect () {
  return request({
    url: `/inv/selectInvNo`,
    method: 'get',
  })
}

/**
 * #=分页查询核注清单关联列表
 * @param data
 */

export function orderCheckList (data) {
  return request({
    url: '/erp/orderInv/list',
    method: 'post',
    data
  })
}

/**
 * #=核注清单带出数据
 * @param params
 */

export function orderCheckInv (params) {
  return request({
    url: `/erp/orderInv/list/checkInv`,
    method: 'get',
    params
  })
}

/**
 * #=新增核注清单关联资料
 * @param data
 */

export function orderCheckAdd (data) {
  return request({
    url: '/erp/orderInv/list/add',
    method: 'post',
    data
  })
}

/**
 * #=修改核注清单关联订单
 * @param data
 */

export function orderCheckEdit (data) {
  return request({
    url: '/erp/orderInv/list/update',
    method: 'put',
    data
  })
}

/**
 * #=批量删除核注清单关联订单
 * @param data
 */

export function orderCheckDelect (idList) {
  return request({
    url: `/erp/orderInv/list/deleteByList`,
    method: 'delete',
    data: {
      idList
    }
  })
}

/**
 * #=导出核注清单关联订单
 * @param {Object} params
 */

export function orderCheckExport (params) {
  const url = process.env.VUE_APP_BASE_API + `/erp/orderInv/list/exportExcel`
  let options = {
    url,
    params
  }
  downloadFile(options)
}
