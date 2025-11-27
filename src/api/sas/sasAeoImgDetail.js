import request from '@/utils/request'
import { downloadFile } from '@/utils/download'

/* #=====料件明细表api===== */
const baseApi = process.env.VUE_APP_BASE_API

/**
 * #=分页查询料件明细表(汇总)
 * @param params
 */
export function getGroupList (params) {
  return request({
    url: `/sas/sasAeoImgDetail/group/list`,
    method: 'get',
    params
  }).then(res => {
    res.data = res.data && res.data[0] === null ? [] : res.data
    return res
  })
}

/**
 * #=分页查询料件明细表(明细)
 * @param params
 */
export function getDetailList (params) {
  return request({
    url: `/sas/sasAeoImgDetail/detail/list`,
    method: 'get',
    params
  }).then(res => {
    res.data = res.data && res.data[0] === null ? [] : res.data
    return res
  })
}

/**
 * #=分页查询料件明细表(汇总)导出
 * @param params
 */
export function exportGroupList (params) {
  const url = `${baseApi}/sas/sasAeoImgDetail/group/list/export`
  downloadFile({
    url,
    method: 'get',
    params
  })
}

/**
 * #=分页查询料件明细表(明细)导出
 * @param params
 */
export function exportDetailList (params) {
  const url = `${baseApi}/sas/sasAeoImgDetail/detail/list/export`
  downloadFile({
    url,
    method: 'get',
    params
  })
}
