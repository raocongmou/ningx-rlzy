import request from '@/utils/request'

/**
 * 进出口产品原产地附件新增
 * @param data
 */
export function addImpExpEdoc (data) {
  return request({
    url: '/zc/impExpOri/addImpExpEdoc',
    method: 'post',
    data
  })
}
