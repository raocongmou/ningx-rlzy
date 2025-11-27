import request from '@/utils/request'

/**
 * #=分页查询出境单证册附件表
 */
export function selectZcAtaAppedocList (data) {
  return request({
    url: '/zc/zcAtaAppedoc/list',
    method: 'post',
    data
  })
}

/**
 * #=批量删除出境单证册附件表
 * @param idList
 */
export function deleteZcAtaAppedocByList (idList) {
  return request({
    url: '/zc/zcAtaAppedoc/list/deleteByList',
    method: 'delete',
    params: {
      idList
    }
  })
}

/**
 * #=上传
 */
export function getFileUploadUrl () {
  return process.env.VUE_APP_BASE_API + '/zc/zcAtaAppedoc/fileUpload'
}

/**
 * #=返回文件地址
 * @param oid
 */
export function previewPDFById (oid) {
  return request({
    url: `/zc/zcAtaAppedoc/${oid}/previewPDF`,
    method: 'get',
    blobFormat: 'dataURL',
    responseType: 'blob'
  })
}
