import request from '@/utils/request'

const baseURL = process.env.VUE_APP_BASE_API

/**
 * #=查询上传单证表
 * @param {object} data
 */
export function getPreClassifyUploadList ({ gdsSeqno, bizopEtpsno }) {
  return request({
    url: '/erp/preClassifyUpload/list',
    method: 'post',
    data: {
      gdsSeqno,
      bizopEtpsno
    }
  })
}

/**
 * #=根据id删除上传单证表
 * @param id
 */
export function deletePreClassifyUploadById (id) {
  return request({
    url: `/erp/preClassifyUpload/list/${id}/delete`,
    method: 'delete'
  })
}

/**
 * #=根据id预览文件
 * @param oid
 */
export function viewPreClassifyUploadById (oid) {
  return request({
    url: `/erp/preClassifyUpload/${oid}/preview`,
    method: 'get',
    // blobFormat: 'objectURL',
    blobFormat: 'dataURL',
    responseType: 'blob'
  })
}

/**
 * #=根据id预览文件
 * @param oid
 */
export function downloadPreClassifyUploadById (oid) {
  return request({
    url: `/erp/preClassifyUpload/${oid}/preview`,
    method: 'get',
    responseType: 'blob'
  })
}

/**
 * #=获取上传地址
 */
export function getFileUploadUrl () {
  return `${baseURL}/erp/preClassifyUpload/fileUpload`
}
