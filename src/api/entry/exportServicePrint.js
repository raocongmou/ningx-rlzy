import request from '@/utils/request'

/**
 * #=打印
 * @param oid
 */
export function printSasExpInfo (oid) {
  return request({
    url: `/sas/sasExpInfo/${oid}/printSasExpInfo`,
    method: 'get',
  })
}

/**
 * #=获取报关单打印数据
 * @param seqNo
 */
export function printEntry (seqNo) {
  return request({
    url: `/sas/sasExpInfo/printEntry`,
    method: 'post',
    params: {
      seqNo,
    },
  })
}

/**
 * #=根据单据编号查找柜在场信息
 * @param seqNo
 */
export function getContainsInfoBySeqNo (seqNo) {
  return request({
    url: `/sas/sasExpInfo/getContainsInfoBySeqNo`,
    method: 'post',
    params: {
      seqNo,
    },
  })
}

/**
 * #=打印核注清单
 * @param oid
 */
export function printInvBscDt (oid) {
  return request({
    url: `/sas/sasExpInfo/${oid}/printInvBscDt`,
    method: 'get',
  })
}
