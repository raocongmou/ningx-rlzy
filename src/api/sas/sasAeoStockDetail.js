import request from '@/utils/request'

/* #=====出入库单据明细表 操作接口===== */

/**
 * #=分页查询出入库单据明细表
 * @param params
 */
export function getList (params) {
  return request({
    url: `/sas/sasAeoStockDetail/list`,
    method: 'get',
    params
  })
}

/**
 * #=根据id查询出入库单据明细表
 * @param id
 */
export function viewById (id) {
  return request({
    url: `/sas/sasAeoStockDetail/list/${id}/view`,
    method: 'get',
  })
}

/**
 * #=新增出入库单据明细表
 * @param data
 */
export function addList (data) {
  return request({
    url: `/sas/sasAeoStockDetail/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=修改出入库单据明细表
 * @param data
 */
export function updateList (data) {
  return request({
    url: `/sas/sasAeoStockDetail/list/update`,
    method: 'post',
    data
  })
}

/**
 * #=批量删除出入库单据明细表
 * @param idList
 */
export function deleteByIdList (idList) {
  return request({
    url: `/sas/sasAeoStockDetail/list/deleteByList`,
    method: 'delete',
    data: {
      idList
    }
  })
}

// =====================表体字段数据=========================

/**
 * 获取最大的流水号(序号)
 */
export function getMaxGdsSeqno (seqNo) {
  return request({
    url: '/sas/sasAeoStockDetail/list/getMaxGdsSeqno',
    method: 'get',
    params: {
      seqNo
    }
  })
}

/**
 * #=企业料号的下拉列表（企业料号）
 * @param mtpckEndprdMarkcd - 料件/成品标志
 * @param gdsMtno
 * @param docType
 * @returns {AxiosPromise}
 */
export function getDataByGdsMtno ({ mtpckEndprdMarkcd = 'E', gdsMtno, docType = null }) {
  const url = {
    'E': '/erp/erpPreDtExg/list/getDataByGdsMtno', // 成品
    'I': '/erp/erpPreDtImg/list/getDataByGdsMtno', // 料件
  }[mtpckEndprdMarkcd]
  return request({
    url,
    method: 'get',
    headers: {
      showErrorMsg: false,
    },
    params: {
      gdsMtno,
      docType,
    }
  })
}

/**
 * 手册（账册）编号
 * @param category - 手册（账册）标识(npts|ems)
 */
export function getPutrecNo (category = 'ems') {
  const url = {
    'npts': '/npts/nptsEmlCusBsc/list/emlNoList', // 手册
    'ems': '/ems/emsCusBsc/list/emsNoList?emsTypecd=1,5', // 账册
  }[category]
  return request({
    url,
    method: 'get',
  })
}

/**
 * 获取“BOM版本号”的下拉
 * @param endprdSeqno - 备案号
 * @param emsNo - 账册编号
 */
export function getUcnsVerno ({ endprdSeqno, emsNo }) {
  return request({
    url: '/ems/emsCusUcnsDt/getPullDown',
    method: 'get',
    params: {
      endprdSeqno,
      emsNo
    }
  })
}

/**
 * 获取“备案序号”的下拉
 * @param {string} gMark  - 成品/料件('E'|'I')
 */
export function getPutrecSeqno (gMark = 'E') {
  return request({
    url: '/erp/erpGoodsTen/list/selectErpGoodsTenByGdsSeqnoList',
    method: 'get',
    params: {
      gMark,
    }
  })
}

/**
 * 获取“核注清单编号”的下拉
 * @param {string} iEFlag - 出库/入库（E|I）
 * @param {string} docType - 账册/手册（A0602|A0610）
 * @param {string} putrecNo - 账册编号
 * @param {string} mtpckEndprdMarkcd - 料件/成品标志
 */
export function getBondInvtNo ({ iEFlag = 'E', docType = 'A0602', putrecNo, mtpckEndprdMarkcd = 'E' }) {
  return request({
    url: '/inv/cus/invCusBsc/getPullDown',
    method: 'get',
    params: {
      iEFlag,
      docType,
      putrecNo,
      mtpckEndprdMarkcd,
    }
  })
}

/**
 * 获取“核注清单序号”的下拉
 * @param {string} iEFlag - 出库/入库（E|I）
 * @param {string} bondInvtNo - 核注清单编号
 */
export function getInvtNo (iEFlag = 'E', bondInvtNo) {
  return request({
    url: '/inv/cus/invCusDt/getPullDown',
    method: 'get',
    params: {
      iEFlag,
      bondInvtNo,
    }
  }).then(res => {
    res.data = (res.data || []).map(el => ({ id: el.gdsSeqno, text: el.gdsSeqno, gdsMtno: el.gdsMtno }))
    return res
  })
}

/**
 * 根据物料标志和归并后序号查询归并商品
 * @param {string} gdsSeqno - 归并后序号
 * @param {string} gMark - 物料标志（I=料件，E=成品）
 * @returns {AxiosPromise}
 */
export function selectByGMarkAndGdsSeqno (gdsSeqno, gMark = 'E') {
  return request({
    url: '/erp/erpGoodsTen/list/selectByGMarkAndGdsSeqno',
    method: 'get',
    params: {
      gMark,
      gdsSeqno,
    }
  })
}
