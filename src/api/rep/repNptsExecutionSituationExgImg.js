import request from '@/utils/request'
/* #=====手册成品/料件执行情况接口=====# */

/**
 * 根据录入企业编码查找所有的加贸手册编号
 */
export function emlNoImgList () {
  return request({
    url: `/rep/nptsExecutionSituationExgImg/emlNoList`,
    method: 'get'
  })
}

/**
 * 手册成品/料件执行情况获取打印数据
 */
export function printNptsExgImgExecution (params) {
  return request({
    url: `/rep/nptsExecutionSituationExgImg/print`,
    method: 'get',
    params,
  })
}

/**
 * 手册 料件耗用汇总列表
 */
export function sumEmlCusImgList (params) {
  return request({
    url: `/rep/nptsExecutionSituationExgImg/sumEmlCusImgList`,
    method: 'get',
    params,
  })
}

/**
 * 手册 打印料件耗用汇总
 */
export function printSumEmlCusImgList (params) {
  return request({
    url: `/rep/nptsExecutionSituationExgImg/sumEmlCusImgList/print`,
    method: 'get',
    params,
  })
}
