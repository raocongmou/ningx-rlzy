import request from '@/utils/request'

/* #=====印章管理 操作接口===== */

const baseBscUrl = '/cop/copSeal' // 基础url

/**
 * #= 获取所有已上传印章
 */
export function getSealList () {
  return request({
    url: `${baseBscUrl}/getAll`,
    method: 'get'
  })
}

/**
 * #= 获取所有已上传印章
 */
export function selectSeal (oid, businessType) {
  return request({
    url: `${baseBscUrl}/select`,
    method: 'post',
    params: {
      oids: oid,
      businessType
    }
  })
}

/**
 * #= 根据业务类型获取印章图片
 */
export function getImage (type) {
  return request({
    url: `${baseBscUrl}/getImage`,
    method: 'post',
    params: {
      type
    }
  })
}

/**
 * #= 取消印章选定
 */
export function unselect (oids, businessType) {
  return request({
    url: `${baseBscUrl}/unselect`,
    method: 'post',
    params: {
      oids,
      businessType
    }
  })
}
