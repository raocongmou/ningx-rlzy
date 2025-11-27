import request from '@/utils/request'
import { downloadFile } from '@/utils/download'

// const baseApi = process.env.VUE_APP_BASE_API
const service = '/entry'

/**
 * #=报关单关单信息
 * @param seqNo
 */
export function querycusdeclare (seqNo) {
  return request({
    url: `${service}/customs/cb/querycusdeclare`,
    method: 'get',
    params: {
      seqNo
    }
  })
}

/**
 * #=报关单转抄
 * @param oid
 */
export function entryCopy (oid) {
  return request({
    url: `${service}/entry/entryHead/list/copy`,
    method: 'get',
    params: {
      id: oid
    }
  })
}

export function entryCopy2 (oid) {
  return request({
    url: `${service}/entry/entryHeadI/list/copy`,
    method: 'get',
    params: {
      id: oid
    }
  })
}

/**
 * #=报关单删除
 * @param seqNo
 */
export function entryDelete (seqNo) {
  return request({
    url: `${service}/entry/entryHead/deleteBySeqNo`,
    method: 'get',
    params: {
      seqNo
    }
  })
}

/**
 * #=报关单导出
 * @param seqNo
 */
export function entryExport (seqNo) {
  return request({
    url: `${service}/customs/cb/exportEntry`,
    method: 'get',
    params: {
      seqNo
    }
  }).then(res => {
    downloadFile(res.data)
    return res
  })
}

/**
 * #=报关单智能审查
 * @param seqNo
 * @param customsCode
 */
export function entryCheck ({ seqNo, customsCode }) {
  return request({
    url: `${service}/entry/entryHead/list/check`,
    method: 'get',
    params: {
      seqNo,
      customsCode
    }
  })
}

/**
 * #=报关单删除(只删除表头)
 * @param seqNo
 */
export function entryDeleteBySeqNo (seqNo) {
  return request({
    url: `${service}/entry/entryHead/deleteBySeqNo`,
    method: 'delete',
    params: {
      seqNo,
    }
  })
}

/**
 * #=报关单删除(删除表头与商品列表)
 * @param seqNo
 */
export function entryDeleteAllBySeqNo (seqNo) {
  return request({
    url: `${service}/entry/entryHead/list/${seqNo}/delete`,
    method: 'get',
  })
}
export function entryDeleteAllBySeqNo2 (seqNo) {
  return request({
    url: `${service}/entry/entryHeadI/list/${seqNo}/delete`,
    method: 'delete',
  })
}
