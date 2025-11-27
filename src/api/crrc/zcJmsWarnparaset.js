import request from '@/utils/request'

/**
 * #=查询该机构预警配置
 */
export function getZcJmsWarnparaset () {
  return request({
    url: '/zc/zcJmsWarnparaset/list/getZcJmsWarnparaset',
    method: 'get'
  })
}

/**
 * #=新增减免税货物管理预警参数设置表
 * @param data
 */
export function addZcJmsWarnparaset (data) {
  return request({
    url: '/zc/zcJmsWarnparaset/list/add',
    method: 'post',
    data
  })
}

/**
 * #=修改减免税货物管理预警参数设置表
 * @param data
 */
export function updateZcJmsWarnparaset (data) {
  return request({
    url: '/zc/zcJmsWarnparaset/list/update',
    method: 'put',
    data
  })
}

/**
 * #=减免税货物管理预警提示-《减免税货物使用状况报告书》预警
 */
export function selectZcJmsWarnparasetWarning () {
  return request({
    url: '/zc/zcJmsWarnparaset/WarningList',
    method: 'post'
  })
}

/**
 * #=修改减免税货物管理预警参数设置表--不再提醒
 * @param oid
 */
export function zcJmsWarnparasetCloseWarning (oid) {
  return request({
    url: '/zc/zcJmsWarnparaset/list/update',
    method: 'put',
    data: {
      oid,
      warnFlag: '2'
    }
  })
}
