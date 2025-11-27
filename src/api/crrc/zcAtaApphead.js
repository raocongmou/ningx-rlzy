import request from '@/utils/request'

/**
 * #=分页查询出境单证册申请表主表
 * @param data
 */
export function selectZcAtaAppheadList (data) {
  return request({
    url: '/zc/zcAtaApphead/list',
    method: 'post',
    data
  })
}

/**
 * #=根据id查询出境单证册申请表主表
 * @param id
 */
export function selectZcAtaAppheadById (id) {
  return request({
    url: `/zc/zcAtaApphead/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=新增出境单证册申请表主表
 * @param data
 */
export function addZcAtaApphead (data) {
  return request({
    url: '/zc/zcAtaApphead/list/add',
    method: 'post',
    data
  })
}

/**
 * #=复制出境单证册申请表主子表
 * @param oid
 * @param dataNo
 */
export function copyZcAtaApphead (oid, dataNo) {
  return request({
    url: '/zc/zcAtaApphead/list/copy',
    method: 'post',
    data: { oid, dataNo }
  })
}

/**
 * #=修改出境单证册申请表主表
 * @param data
 */
export function updateZcAtaApphead (data) {
  return request({
    url: '/zc/zcAtaApphead/list/update',
    method: 'put',
    data
  })
}

/**
 * #=批量删除出境单证册申请表主表1
 * @param ids
 */
export function deleteZcAtaAppheadByList (ids) {
  return request({
    url: '/zc/zcAtaApphead/list/deleteByList',
    method: 'delete',
    params: {
      idList: ids
    }
  })
}

// =====================================

/**
 * #=查询【暂时出境货物查询统计】列表
 */
export function getTempExportGoodsList (params) {
  return request({
    url: '/zc/zcAtaApplist/list/goodsStatis',
    method: 'get',
    params
  })
}

/**
 * #=导出【暂时出境货物查询统计】列表数据
 */
export function exportTempExportGoodsList (data) {
  return request({
    url: '/zc/zcAtaApplist/exportGoodsStatis',
    method: 'post',
    responseType: 'blob',
    data
  })
}

/**
 * #=ATA单证册管理预警提示-出境单证册的到期提醒列表
 */
export function selectAtaAppDateWarning () {
  return request({
    url: '/zc/zcAtaApphead/WarningList',
    method: 'get'
  })
}

/**
 * #=ATA单证册管理预警提示-出境单证册/暂时出境货物的到期提醒-关闭
 */
export function zcAtaAppCloseWarning (data) {
  return request({
    url: `/zc/zcAtaApphead/list/update`,
    method: 'put',
    data
  })
}

/**
 * #=ATA单证册管理预警提示-出境单证册暂时出境货物的到期提醒列表
 */
export function selectAtaAppTempGoodsDateWarning () {
  return request({
    url: '/zc/zcAtaApphead/WarningList',
    method: 'get'
  })
}
