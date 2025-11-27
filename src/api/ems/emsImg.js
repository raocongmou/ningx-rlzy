import request from '@/utils/request'

const baseUrl = '/ems/emsCusImg'

/**
 * #=根据 备案料号 查询账册备案正式表料件
 */
export function selectByEmsNoAndGdsMtno (gdsMtno, emsNo) {
  return request({
    url: `${baseUrl}/list/selectByEmsNoAndGdsMtno`,
    method: 'get',
    params: {
      gdsMtno,
      emsNo
    }
  })
}

/**
 * #=根据 备案序号 查询账册备案正式表料件
 */
export function selectByEmsNoAndGdsSeqno (gdsSeqno, emsNo) {
  return request({
    url: `${baseUrl}/list/selectImgByEmsNoAndGdsSeqno`,
    method: 'get',
    params: {
      gdsSeqno,
      emsNo
    }
  })
}
