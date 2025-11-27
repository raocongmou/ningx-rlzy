import request from '@/utils/request'

/* #=====报关数据清单接口api===== */

/**
 * #=分页查询sasDocDecInvList
 * @param data
 */
export function getSasDocDecInvList (data) {
  return request({
    url: '/sas/sasDocDecInvList/list',
    method: 'post',
    data
  })
}

/**
 * #=根据id查询sasDocDecInvList
 * @param data
 */
export function getSasDocDecInvListInfo (id) {
  return request({
    url: `/sas/sasDocDecInvList/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=清单表体打印
 * @param data
 */
export function moreInvExport (data) {
  return request({
    url: `/sas/sasDocDecInvList/moreInvExport`,
    method: 'get',
    data
  })
}

/**
 * #=清单草单打印pdf接口
 * @param oid
 */
export function exportPrint (oid) {
  return request({
    url: `/sas/sasDocDecInvList/exportPrint`,
    method: 'get',
    params: {
      oid
    }
  })
}
