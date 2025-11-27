import request from '@/utils/request'

// const service = '/erp'

/**
 * #=景智出口发票数据分页查询
 * @param {object} data
 */
export function getInvoiceList (data) {
  return request({
    url: `/erp/exportInvoiceInfo/list`,
    method: 'post',
    data
  })
}

/**
 * #=查询发票编号相同的进口发票
 * @param {string} invoiceNo
 */
export function selectInvoiceNos ({ invoiceNo }) {
  return request({
    url: `/erp/exportInvoiceInfo/list/selectInvoiceNos`,
    method: 'post',
    params: {
      invoiceNo
    }
  })
}

/**
 * #=根据idList和清单编号，把出口发票数据生成到清单下
 * @param {string} idList - 选中的进口发票数据的OID根据“,”拼接成的字符串
 * @param {string} bondInvtNo - 清单编号
 * @param {string} iEFlag - 进出口标识
 */
export function generateDt ({ idList, bondInvtNo, iEFlag = 'E' }) {
  return request({
    url: `/erp/exportInvoiceInfo/list/generateDt`,
    method: 'post',
    params: {
      idList,
      bondInvtNo,
      iEFlag,
    }
  })
}

/**
 * #=关联核注清单列表
 * @param {string} iEFlag
 */
export function getInvBscList (iEFlag = 'E') {
  return request({
    url: `/inv/invBsc/list`,
    method: 'get',
    params: {
      iEFlag,
      docType: 'A0602',
      mtpckEndprdMarkcd: iEFlag,
      chkStatus: 'S',
    }
  })
}
