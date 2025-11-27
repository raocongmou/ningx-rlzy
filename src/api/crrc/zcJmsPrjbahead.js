import request from '@/utils/request'

/**
 * #=分页查询减免税项目申请主表
 * @param data
 */
export function selectZcJmsPrjbaheadList (data) {
  return request({
    url: '/zc/zcJmsPrjbahead/list',
    method: 'post',
    data
  })
}

/**
 * #=根据id查询减免税项目申请主表
 * @param id
 */
export function selectZcJmsPrjbaheadById (id) {
  return request({
    url: `/zc/zcJmsPrjbahead/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=根据id删除减免税项目申请主表
 * @param id
 */
export function deleteZcJmsPrjbaheadById (id) {
  return request({
    url: `/zc/zcJmsPrjbahead/list/${id}/delete`,
    method: 'delete'
  })
}

/**
 * #=批量删除减免税项目申请主表
 * @param ids
 */
export function deleteZcJmsPrjbaheadByList (ids) {
  return request({
    url: `/zc/zcJmsPrjbahead/list/deleteByList`,
    method: 'delete',
    params: {
      idList: ids
    }
  })
}

/**
 * #=新增减免税项目申请主表
 * @param data
 */
export function addZcJmsPrjbahead (data) {
  return request({
    url: `/zc/zcJmsPrjbahead/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=修改减免税项目申请主表
 * @param data
 */
export function updateZcJmsPrjbahead (data) {
  return request({
    url: `/zc/zcJmsPrjbahead/list/update`,
    method: 'put',
    data
  })
}

/**
 * 复核
 * @param data
 */
export function review (data) {
  return request({
    url: `/zc/zcJmsPrjbahead/list/updateCheckStatus`,
    method: 'post',
    data
  })
}

/**
 * #=减免税货物管理预警提示-减免税货物的《征免税证明》
 */
export function selectZcJmsPrjbaheadWarning () {
  return request({
    url: '/zc/zcJmsPrjbahead/WarningList',
    method: 'post'
  })
}

/**
 * #=修改减免税项目申请主表
 * @param oid
 */
export function zcJmsPrjbaheadCloseWarning (oid) {
  return request({
    url: `/zc/zcJmsPrjbahead/list/update`,
    method: 'put',
    data: {
      oid,
      warnFlag: '2'
    }
  })
}

/**
 * #=同步报关单信息
 * @param cutId
 */
export function sync (oid, cutId) {
  return request({
    url: `/zc/zcJmsPrjbahead/sync`,
    method: 'post',
    params: {
      oid,
      cutId
    }
  })
}
