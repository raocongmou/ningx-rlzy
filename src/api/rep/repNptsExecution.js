import request from '@/utils/request'
/* #=====手册料件执行情况接口=====# */

/**
 * 根据录入企业编码查找所有的加贸手册编号
 */
export function emlNoImgList (params) {
  return request({
    url: `/rep/nptsImgExecution/emlNoList?showType=${params}`,
    method: 'get'
  })
}

/**
 * 根据手册号获取对应的料件信息
 * @param {Object} params
 */
export function getEmlCusImgList (params) {
  return request({
    url: `/rep/nptsImgExecution/getEmlCusImgList`,
    method: 'get',
    params
  })
}

/**
 * 统计加贸手册备案料件
 * @param {Object} params
 */
export function conutEmlCusImgList (params) {
  return request({
    url: `/rep/nptsImgExecution/countEmlCusImgList`,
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
    url: `/rep/nptsImgExecution/showInvList`,
    method: 'get',
    params
  })
}

/**
 * 获取手册料件耗用明细列表
 * @param {Object} params
 */
export function showNptsImgExpendList (params) {
  return request({
    url: `/rep/nptsImgExecution/showImgExpendList`,
    method: 'get',
    params
  })
}

/**
 * 查询手册料件执行情况字段配置
 */
export function viewRepImgConfig () {
  return request({
    url: `rep/nptsImgExecution/viewRepImgConfig`,
    method: 'get'
  })
}

/**
 * 修改手册料件执行情况字段配置
 */
export function updateRepImgConfig (data) {
  return request({
    url: `rep/nptsImgExecution/updateRepImgConfig`,
    method: 'put',
    data
  })
}

/**
 * 手册料件执行情况导出
 */
export function exportImgExcel (params) {
  return request({
    url: `/rep/nptsImgExecution/exportExcel`,
    method: 'get',
    params,
    responseType: 'blob'
  })
}

/**
 * 手册料件清单详细信息执行情况导出
 */
export function exportImgInvListExcel (params) {
  return request({
    url: `/rep/nptsImgExecution/exportImgListExcel`,
    method: 'get',
    params,
    responseType: 'blob'
  })
}

/**
 * 手册料件耗用明细导出
 */
export function exportNptsImgExpendListExcel (params) {
  return request({
    url: `/rep/nptsImgExecution/exportImgExpendListExcel`,
    method: 'get',
    params,
    responseType: 'blob'
  })
}

/**
 * 手册料件执行情况获取打印数据
 */
export function printNptsImgExecution (params) {
  return request({
    url: `/rep/nptsImgExecution/print`,
    method: 'get',
    params,
  })
}

/* #=====手册成品执行情况接口=====# */

/**
 * 根据录入企业编码查找所有的加贸手册编号
 */
export function emlNoList (params) {
  return request({
    url: `/rep/nptsExgExecution/emlNoList?showType=${params}`,
    method: 'get'
  })
}

/**
 * 根据手册号获取对应的成品信息
 * @param {Object} params
 */
export function getEmlCusExgList (params) {
  return request({
    url: `/rep/nptsExgExecution/getEmlCusExgList`,
    method: 'get',
    params
  })
}

/**
 * 统计加贸手册备案成品
 * @param {Object} params
 */
export function conutEmlCusExgList (params) {
  return request({
    url: `/rep/nptsExgExecution/countEmlCusExgList`,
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
    url: `/rep/nptsExgExecution/showInvList`,
    method: 'get',
    params
  })
}

/**
 * 查询手册成品执行情况字段配置
 */
export function viewRepExgConfig () {
  return request({
    url: `rep/nptsExgExecution/viewRepExgConfig`,
    method: 'get'
  })
}

/**
 * 修改手册成品执行情况字段配置
 */
export function updateRepExgConfig (data) {
  return request({
    url: `rep/nptsExgExecution/updateRepExgConfig`,
    method: 'put',
    data
  })
}

/**
 * 手册成品执行情况导出
 */
export function exportExgExcel (params) {
  return request({
    url: `/rep/nptsExgExecution/exportExcel`,
    method: 'get',
    params,
    responseType: 'blob'
  })
}

/**
 * 手册成品清单详细信息执行情况导出
 */
export function exportExgInvListExcel (params) {
  return request({
    url: `/rep/nptsExgExecution/exportInvListExcel`,
    method: 'get',
    params,
    responseType: 'blob'
  })
}

/**
 * 手册料件执行情况获取打印数据
 */
export function printNptsExgExecution (params) {
  return request({
    url: `/rep/nptsExgExecution/print`,
    method: 'get',
    params,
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
