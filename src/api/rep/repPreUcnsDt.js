/** 账册单损耗显示
 * #=新增选中的单损耗
 * #=点击删除时，删除选中的单损耗单据
 * #=单损耗商品导入
 * #=点击搜索时，显示账册单损耗的数据
 * #=推送单损耗到账册中
 */
import request from '@/utils/request'
import { JsonSerialize } from '@/utils/commonFn'

const BASE_API = process.env.VUE_APP_BASE_API
// const service = '/temp'
const service = ''

/**
 * #=新增选中的单损耗
 */
export function addUcnsDtByIdList (idList) {
  return request({
    url: `${service}/rep/repPreUcnsDt/addUcnsDtByIdList`,
    method: 'post',
    params: {
      idList
    }
  })
}

/**
 * #=点击删除时，删除选中的单损耗单据
 */
export function deleteByList (idList) {
  return request({
    url: `${service}/rep/repPreUcnsDt/deleteByList`,
    method: 'post',
    params: {
      idList
    }
  })
}

/**
 * #=单损耗商品导入
 */
export function repPreUcnsDtImport (params) {
  return `${BASE_API + service}/rep/repPreUcnsDt/import?${JsonSerialize(params) || ''}`
}

/**
 * #=点击搜索时，显示账册单损耗的数据
 */
export function repPreUcnsDtList (params) {
  return request({
    url: `${service}/rep/repPreUcnsDt/list`,
    method: 'post',
    params
  })
}

/**
 * #=推送单损耗到账册中
 */
export function pushUcnsDt (params) {
  return request({
    url: `${service}/rep/repPreUcnsDt/pushUcnsDt`,
    method: 'post',
    params
  })
}
