import request from '@/utils/request'

/**
 * 下载导入格式模板
 * @param fileName
 */
export function downloadTemplate (params) {
  return request({
    url: '/importTemplate/download',
    method: 'post',
    responseType: 'blob',
    params
  })
}
