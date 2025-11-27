import request from '@/utils/request'
import { formExport } from '@/utils/index'

const BASE_API = process.env.VUE_APP_BASE_API

/* #=====外发加工申请表api===== */

const baseBscUrl = '/sas/sasApplyBsc/list' // 预录入表基础url
const baseCusUrl = '/sas/sasApplyCusBsc/list' // 正式表基础url
const baseHisUrl = '/sas/sasApplyHisBsc/list' // 历史表基础url

/**
 * #=预录入列表
 * @param params
 */
export function getApplyBscList (params) {
  return request({
    url: `${baseBscUrl}`,
    method: 'get',
    params
  })
}

/**
 * #=正式数据列表
 * @param params
 */
export function getApplyCusList (params) {
  return request({
    url: `${baseCusUrl}`,
    method: 'get',
    params
  })
}

/**
 * #=历史数据列表
 * @param params
 */
export function getApplyHisList (params) {
  return request({
    url: `${baseHisUrl}`,
    method: 'get',
    params
  })
}

/**
 * #=预录入列表-删除
 * @param id
 */
export function deleteApplyBscList (id) {
  return request({
    url: `${baseBscUrl}/${id}/delete`,
    method: 'delete',
  })
}

/**
 * #=预录入列表-新增
 * @param {object} data
 */
export function addApplyBscList (data) {
  return request({
    url: `${baseBscUrl}/add`,
    method: 'post',
    data
  })
}

/**
 * #=预录入列表-修改
 * @param {object} data
 */
export function updateApplyBscList (data) {
  return request({
    url: `${baseBscUrl}/update`,
    method: 'put',
    data
  })
}

/**
 * #=-查阅
 * @param {string} id
 * @param {string} tabType tab标记 预录入、正式、历史
 */
export function viewApplyBscList (id, tabType) {
  return request({
    url: `/sas/sasApply${tabType}/list/${id}/view`,
    method: 'get',
  })
}

/**
 * #=打印
 * @param {string} id 主键
 * @param {string} isPre 是否为预录入表，默认为预录入表，1-预录入表，2-正式表，非1&非2&不为空-历史表
 */
export function printApplyBscList (id, isPre) {
  let params = {
    id,
    isPre
  }
  const url = `${BASE_API}${baseBscUrl}/print`
  formExport(url, true, 'get', params)
}

/**
 * #=申报
 * @param {object} data form 数据
 */
export function submitApplyBscList (data) {
  return request({
    url: `${baseBscUrl}/submit`,
    method: 'post',
    data
  })
}

/**
 * #=获取申清表编号下拉
 * @param {string} docType 手账册类型
 */
export function getPullDown (docType) {
  return request({
    url: `/sas/sasApplyCusBsc/getPullDown`,
    method: 'get',
    params: {
      docType
    }
  })
}

/**
 * #=根据申清表编号获取申请表信息
 * @param {string} gcdNo 申清表编号
 */
export function getData (gcdNo) {
  return request({
    url: `/sas/sasApplyCusBsc/getData`,
    method: 'get',
    params: {
      gcdNo
    }
  })
}

/**
 * #=获取变更数据
 * @param {string} id 主键
 */
export function getChgData (id) {
  return request({
    url: `${baseCusUrl}/getChgData`,
    method: 'get',
    params: {
      id
    }
  })
}
