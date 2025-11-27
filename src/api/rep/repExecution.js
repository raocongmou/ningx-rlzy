import request from '@/utils/request'
/* #=====账册料件执行情况接口=====# */

/**
 * 根据录入企业编码查找所有的加贸账册编号
 */
export function emsNoImgList (params) {
  return request({
    url: `/rep/imgExecution/emsNoList?showType=${params}`,
    method: 'get'
  })
}

/**
 * 根据账册号获取对应的料件信息
 * @param {Object} params
 */
export function getEmsCusImgList (params) {
  return request({
    url: `/rep/imgExecution/getEmsCusImgList`,
    method: 'get',
    params
  })
}

/**
 * 统计加贸账册备案料件
 * @param {Object} params
 */
export function conutEmsCusImgList (params) {
  return request({
    url: `/rep/imgExecution/countEmsCusImgList`,
    method: 'get',
    params
  })
}

/**
 * 统计字段时列出清单详细信息
 * @param {Object} params
 */
export function showInvImgList (params) {
  return request({
    url: `/rep/imgExecution/showInvList`,
    method: 'get',
    params
  })
}

/**
 * 获取料件耗用明细列表
 * @param {Object} params
 */
export function showImgExpendList (params) {
  return request({
    url: `/rep/imgExecution/showImgExpendList`,
    method: 'get',
    params
  })
}

/**
 * 获取账册本期期初日期
 * @param {String} params
 */
export function selectImgdclTime (params) {
  return request({
    url: `/rep/imgExecution/selectdclTime?emsNo=${params}`,
    method: 'get'
  })
}

/**
 * 查询账册料件执行情况字段配置
 */
export function viewRepImgConfig () {
  return request({
    url: `/rep/imgExecution/viewRepImgConfig`,
    method: 'get'
  })
}

/**
 * 修改账册料件执行情况字段配置
 */
export function updateRepImgConfig (data) {
  return request({
    url: `/rep/imgExecution/updateRepImgConfig`,
    method: 'put',
    data
  })
}

/**
 * 账册料件执行情况导出
 */
export function exportImgExcel (params) {
  return request({
    url: `/rep/imgExecution/exportExcel`,
    method: 'get',
    params,
    responseType: 'blob'
  })
}

/**
 * 账册料件清单详细信息执行情况导出
 */
export function exportImgInvListExcel (params) {
  return request({
    url: `/rep/imgExecution/exportImgListExcel`,
    method: 'get',
    params,
    responseType: 'blob'
  })
}

/**
 * 账册料件耗用明细导出
 */
export function exportImgExpendListExcel (params) {
  return request({
    url: `/rep/imgExecution/exportImgExpendListExcel`,
    method: 'get',
    params,
    responseType: 'blob'
  })
}

/* #=====账册成品执行情况接口=====# */

/**
 * 根据录入企业编码查找所有的加贸账册编号
 */
export function emsNoList (params) {
  return request({
    url: `/rep/exgExecution/emsNoList?showType=${params}`,
    method: 'get'
  })
}

/**
 * 根据账册号获取对应的成品信息
 * @param {Object} params
 */
export function getEmlCusExgList (params) {
  return request({
    url: `/rep/exgExecution/getEmsCusExgList`,
    method: 'get',
    params
  })
}

/**
 * 统计加贸账册备案成品
 * @param {Object} params
 */
export function conutEmlCusExgList (params) {
  return request({
    url: `/rep/exgExecution/countEmsCusExgList`,
    method: 'get',
    params
  })
}

/**
 * 统计字段时列出清单详细信息
 * @param {Object} params
 */
export function showInvList (params) {
  return request({
    url: `/rep/exgExecution/showInvList`,
    method: 'get',
    params
  })
}

/**
 * 获取账册本期期初日期
 * @param {String} params
 */
export function selectdclTime (params) {
  return request({
    url: `/rep/exgExecution/selectdclTime?emsNo=${params}`,
    method: 'get'
  })
}

/**
 * 查询账册成品执行情况字段配置
 */
export function viewRepExgConfig () {
  return request({
    url: `/rep/exgExecution/viewRepExgConfig`,
    method: 'get'
  })
}

/**
 * 修改账册成品执行情况字段配置
 */
export function updateRepExgConfig (data) {
  return request({
    url: `/rep/exgExecution/updateRepExgConfig`,
    method: 'put',
    data
  })
}

/**
 * 账册成品执行情况导出
 */
export function exportExgExcel (params) {
  return request({
    url: `/rep/exgExecution/exportExcel`,
    method: 'get',
    params,
    responseType: 'blob'
  })
}

/**
 * 账册成品清单详细信息执行情况导出
 */
export function exportExgInvListExcel (params) {
  return request({
    url: `/rep/exgExecution/exportInvListExcel`,
    method: 'get',
    params,
    responseType: 'blob'
  })
}

/**
 * 获取料件执行情况表清单列表数据
 * @param {Object} params
 */
export function selectInvList (params) {
  return request({
    url: `/rep/imgExecution/selectInvList`,
    method: 'get',
    params
  })
}
/**
 * 导出清单列表
 */
export function exportInvExcel (params) {
  return request({
    url: `/rep/imgExecution/exportInvExcel`,
    method: 'get',
    params,
    responseType: 'blob'
  })
}
