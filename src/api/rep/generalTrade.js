/** 一般贸易执行情况（手册）
 * #=获取汇总列表
 */
import request from '@/utils/request'
import { downloadFile } from '@/utils/download'

const baseURL = process.env.VUE_APP_BASE_API
const service = '/entry'

/**
 * #=获取汇总列表
 */
export function getList (params) {
  return request({
    url: `${service}/generalTrade/query/list/sum`,
    method: 'get',
    params
  })
}

/**
 * #=明细列表-申报
 */
export function getDetail (params) {
  return request({
    url: `${service}/generalTrade/query/list/detail`,
    method: 'get',
    params
  })
}

/**
 * #=明细列表-未申报
 */
export function getPreDetail (params) {
  return request({
    url: `${service}/generalTrade/query/list/preDetail`,
    method: 'get',
    params
  })
}

/**
 * #=自定义列表-查询
 */
export function conditionQuery () {
  return request({
    url: `${service}/entry/query/condition/cop`,
    method: 'get',
  })
}

/**
 * #=自定义列表-保存
 * GTSUM
 * GTDETAIL
 */
export function conditionSave (data) {
  return request({
    url: `${service}/entry/query/condition/save`,
    method: 'post',
    data: {
      personOrOrg: true,
      ...data
    }
  })
}

/**
 * #=下载汇总列表
 */
export function exportListSum (params) {
  downloadFile({
    url: `${baseURL + service}/generalTrade/query/export/sum`,
    method: 'get',
    params,
  })
}

/**
 * #=下载明细列表
 */
export function exportListDetail (params) {
  downloadFile({
    url: `${baseURL + service}/generalTrade/query/export/detail`,
    method: 'get',
    params,
  })
}

/**
 * #=下载未申报明细列表
 */
export function exportListPreDetail (params) {
  downloadFile({
    url: `${baseURL + service}/generalTrade/query/export/preDetail`,
    method: 'get',
    params,
  })
}

/**
 * #=字段统计币制默认值
 */
export function getValueByInputCopNo (setupCode) {
  return request({
    url: `/cod_cus/codCusSystemParameter/getValueByCode`,
    method: 'get',
    params: { setupCode },
  })
}
