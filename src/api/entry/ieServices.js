import request from '@/utils/request'

const baseApi = process.env.VUE_APP_BASE_API

/**
 * 导入Excel地址
 */
export function importSasExpInfoPath () {
  return `${baseApi}/sas/sasExpInfo/import`
}

/**
 * #=查询
 * @param data
 */
export function getList (data) {
  return request({
    url: `/sas/sasExpInfo/list`,
    method: 'post',
    data,
  })
}

/**
 * #=查询
 * @param id
 */
export function printSasExpInfo (id) {
  return request({
    url: `/sas/sasExpInfo/list/${id}/print`,
    method: 'get',
  })
}
/**
 * #=新增出口资料表
 * @param data
 */
export function addSasExpInfo (data) {
  return request({
    url: `/sas/sasExpInfo/list/add`,
    method: 'post',
    data,
  })
}

/**
 * #=修改出口资料表
 * @param data
 */
export function updateSasExpInfo (data) {
  return request({
    url: `/sas/sasExpInfo/list/update`,
    method: 'put',
    data,
  })
}

/**
 * #=根据id查询出口资料表
 * @param id
 */
export function getSasExpInfoById (id) {
  return request({
    url: `/sas/sasExpInfo/list/${id}/view`,
    method: 'get',
  })
}

/**
 * #=批量删除出口资料表
 * @param idList
 */
export function deleteSasExpInfoByList (idList) {
  return request({
    url: `/sas/sasExpInfo/list/deleteByList`,
    method: 'delete',
    params: {
      idList,
    },
  })
}

/**
 * #=海运舱单操 集装箱检索
 * @param idList
 */
export function queryBoxInformation ({ container, location }) {
  return request({
    url: `/sas/sasLading/queryBoxInformation`,
    method: 'get',
    params: {
      container,
      location,
    },
  }).then(res => {
    const d = res.data
    const data = {
      'dischargePort': d.unloadingLocationId, // 卸货港
      'shipName': d.shipName, // 运输工具名称
      'trafName': d.IMO, // IMO号(运输工具名称)
      'voyNo': d.journeyID, // 航次号
      'boxOwner': d.carrierID, // 箱主
      'bookingNo': d.bookingNumber, // 订舱单号

      'wharfCode': d.port, // 码头代码
      'location': d.port, // 码头代码
      'container': d.container, // 集装箱号
      'containerSize': d.characteristicCode, // 箱型尺寸
    }
    return { data }
  })
}

/**
 * #=复制出口资料
 * @param oid
 */
export function getSasExpInfoCopyInfo (oid) {
  return request({
    url: `/sas/sasExpInfo/copyInfo`,
    method: 'get',
    params: {
      oid,
    },
  })
}

/**
 * #=保存复制的出口资料--新增一条数据(包括表头，表体，集装箱)
 * @param data
 */
export function addSasExpInfoAll (data) {
  return request({
    url: `/sas/sasExpInfo/insertInfoAll`,
    method: 'post',
    data,
  })
}

/**
 * #=根据id申报出口资料表
 * @param id
 */
export function declareSasExpInfoById (id) {
  return request({
    url: `/sas/sasExpInfo/list/${id}/declare`,
    method: 'post',
  })
}

/**
 * #=新增出口资料表之前先取模板表信息
 */
export function getAddBeforeByDefine () {
  return request({
    url: `/sas/sasExpInfo/list/addBeforeByDefine`,
    method: 'get',
  })
}
/**
 * #=新增出口资料表之前先取模板表信息
 */
export function getAlertMessage () {
  return request({
    url: `/sas/sasExpInfo/alertMessage`,
    method: 'get',
  })
}

/**
 * #=报关情景
 * @param sceneType - 情景类型: 1一般贸易(自己报关), 2加工贸易(自己报关),3加工贸易(自己报关),4一般贸易(外发报关)
 * @param oid
 */
export function declare ({ sceneType, oid }) {
  return request({
    url: `/sas/sasYtgSceneConf/declare`,
    method: 'post',
    params: {
      sceneType,
      oid,
    },
  })
}

/**
 * #=查询壹通关回执以及清单回执
 * @param {string} seqNo - 单据编号
 * @param {string} ytgMessageId - 返回的回执id
 */
export function listRec ({ seqNo, ytgMessageId }) {
  return request({
    url: `/sas/sasLadingRecLog/listRec`,
    method: 'get',
    params: {
      seqNo,
      ytgMessageId,
    },
  })
}

/* 货物
 *========================================== */

/**
 * #=分页查询货物
 * @param data
 */
export function getSasGoodsList (data) {
  return request({
    url: `/sas/sasGoods/list`,
    method: 'post',
    data: {
      'pageSize': 100,
      'pageNumber': 1,
      ...data,
    },
  })
}

/**
 * #=新增货物
 * @param data
 */
export function addSasGoods (data) {
  return request({
    url: `/sas/sasGoods/list/add`,
    method: 'post',
    data,
  })
}

/**
 * #=修改货物
 * @param data
 */
export function updateSasGoods (data) {
  return request({
    url: `/sas/sasGoods/list/update`,
    method: 'put',
    data,
  })
}

/**
 * #=批量删除货物
 * @param idList
 */
export function deleteSasGoodsByList (idList) {
  return request({
    url: `/sas/sasGoods/list/deleteByList`,
    method: 'delete',
    params: {
      idList,
    },
  })
}

/* 集装箱
 *========================================== */
/**
 * #=分页查询集装箱
 * @param data
 */
export function getSasContainer (data) {
  return request({
    url: `/sas/sasContainer/list`,
    method: 'post',
    data: {
      'pageSize': 100,
      'pageNumber': 1,
      ...data,
    },
  })
}

/**
 * #=新增集装箱
 * @param data
 */
export function addSasContainer (data) {
  return request({
    url: `/sas/sasContainer/list/add`,
    method: 'post',
    data,
  })
}

/**
 * #=修改集装箱
 * @param data
 */
export function updateSasContainer (data) {
  return request({
    url: `/sas/sasContainer/list/update`,
    method: 'put',
    data,
  })
}

/**
 * #=根据id删除集装箱
 * @param id
 */
export function deleteSasContainer (id) {
  return request({
    url: `/sas/sasContainer/list/${id}/delete`,
    method: 'delete',
  })
}

/* 其他包装 操作接口
 *========================================== */
/**
 * #=分页查询其他包装
 * @param data
 */
export function getSasOtherPack ({ seqNo }) {
  return request({
    url: `/sas/sasOtherPack/list`,
    method: 'post',
    data: {
      'pageSize': 1000,
      'pageNumber': 1,
      seqNo,
    },
  })
}

/**
 * #=新增其他包装
 * @param data
 */
export function addSasOtherPack (data) {
  return request({
    url: `/sas/sasOtherPack/list/add`,
    method: 'post',
    data,
  })
}

/**
 * #=修改其他包装
 * @param data
 */
export function updateSasOtherPack (data) {
  return request({
    url: `/sas/sasOtherPack/list/update`,
    method: 'put',
    data,
  })
}

/**
 * #=批量删除其他包装
 * @param idList
 */
export function deleteSasOtherPackByList (idList) {
  return request({
    url: `/sas/sasOtherPack/list/deleteByList`,
    method: 'delete',
    params: {
      idList,
    },
  })
}

/* 报关单基础数据
 *==================================== */
/**
 * #=商品选择列表
 * @param params
 */
export function entryBaseGoodChooseList (params = { codeTS: '', gName: '' }) {
  return request({
    url: '/cod_cus/codCusComplex/list/chooseData',
    method: 'get',
    params,
  })
}

/**
 * #=根据商品编码获取商品检验检疫编码
 * @param codeTS
 */
export function entryBaseGoodCiqCodeList ({ codeTS }) {
  return request({
    url: '/cod/entry/entrycusent/getRegCoCgacAndName',
    method: 'get',
    params: {
      copGbCode: codeTS,
    },
  })
}

/**
 * #=根据商品编码获取商品规格型号属性列表
 * @param codeTS
 */
export function entryBaseGoodModelAttrList (codeTS) {
  return request({
    url: '/cod_cus/codMerchElement/findByCodeTs',
    method: 'get',
    params: {
      codeTs: codeTS,
    },
  })
}

/**
 * #=商品历史记录
 * @param params
 */
export function entryBaseCodCusComplex (params = { codeTS: '', tradeCode: '' }) {
  return request({
    url: '/entry/entry/entryList/codCusComplex',
    method: 'get',
    params,
  })
}

/**
 * #=船期查询
 * @param params
 */
export function entryBaseQueryDecl (params) {
  return request({
    url: `/sas/sasLading/queryDecl`,
    method: 'get',
    params,
  })
}
