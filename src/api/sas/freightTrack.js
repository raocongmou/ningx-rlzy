import request from '@/utils/request'

/**
 * #=分页查询进口货物发运动态跟踪表物流状态！=4(搜索)
 * @param params
 */
export function selectSasFreightTrackList (params) {
  return request({
    url: '/sas/sasFreightTrack/list',
    method: 'get',
    params
  })
}

/**
 * #=分页查询进口货物发运动态跟踪表物流状态=4(搜索)
 * @param params
 */
export function selectSasFreightTrackListIsFour (params) {
  return request({
    url: '/sas/sasFreightTrack/listIsFour',
    method: 'get',
    params
  })
}

/**
 * #=根据id查询进口货物发运动态跟踪表
 * @param id
 */
export function selectSasFreightTrackById (id) {
  return request({
    url: `/sas/sasFreightTrack/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=修改进口货物发运动态跟踪表
 * @param data
 */
export function updateSasFreightTrack (data) {
  return request({
    url: '/sas/sasFreightTrack/list/update',
    method: 'put',
    data
  })
}

/**
 * #=确认完成后记录
 * @param oid
 * @param data
 */
export function updateModifyLogo (oid, data) {
  return request({
    url: '/sas/sasFreightTrack/list/update',
    method: 'put',
    data: {
      ...data,
      oid,
      modifyLogo: '1'
    }
  })
}

/**
 * #=导出
 * @param data
 */
export function exportCollectCount (data) {
  return request({
    url: '/sas/sasFreightTrack/export',
    method: 'post',
    responseType: 'blob',
    data
  })
}

/**
 * #=国内运输企业下拉
 */
export function selectCompanys () {
  return request({
    url: '/sas/sasFreightTrack/list/copEntInfo',
    method: 'get',
  })
  /* .then(res => {
    return {
      data: (res.data || []).map(item => ({
        id: item.domesticTransportCompany,
        text: item.domesticTransportCompany
      }))
    }
  }) */
}

export default {
  query: selectSasFreightTrackList,
  queryById: selectSasFreightTrackById,
  update: updateSasFreightTrack,
  export: exportCollectCount
}
