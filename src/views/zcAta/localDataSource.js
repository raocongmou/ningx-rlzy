const dataSource = {
  warnFlag: [
    { id: '1', text: '提醒' },
    { id: '2', text: '不再提醒' }
  ],

  // 取证方式
  takeMode: [
    { id: '1', text: '自取' },
    { id: '2', text: '快递' }
  ],

  // 申请人身份证明文件类型
  appIdName: [
    { id: '1', text: '企业法人营业执照' },
    { id: '2', text: '事业单位法人证书' },
    { id: '3', text: '组织机构代码（仅限政府机关法人）' },
    { id: '4', text: '社会团体法人登记证书' },
    { id: '5', text: '常驻代表机构登记证' },
    { id: '6', text: '身份证' }
  ],

  // 申请内容
  appCont: [
    { id: '1', text: '投标保函' },
    { id: '2', text: '税款保函' },
    { id: '3', text: '履约保函' },
    { id: '4', text: '质保金保函' },
    { id: '5', text: '进度款保函' }
  ],

  // 货物用途
  gdsUse: [
    { id: '1', text: '展览会和交易会货物' },
    { id: '2', text: '专业设备' },
    { id: '3', text: '商业样品' },
    { id: '4', text: '其他' }
  ],

  // 运输方式
  transMode: [
    { id: '1', text: '货运(航空运输)' },
    { id: '2', text: '货运(水路运输)' },
    { id: '3', text: '货运(公路运输)' },
    { id: '4', text: '货运(铁路运输)' },
    { id: '5', text: '随身携带(航空运输)' },
    { id: '6', text: '随身携带(水路运输)' },
    { id: '7', text: '随身携带(公路运输)' },
    { id: '8', text: '随身携带(铁路运输)' }
  ],

  // 担保方式
  assureMode: [
    { id: '1', text: '押金（电汇）' },
    { id: '2', text: '押金（支票）' },
    { id: '3', text: '押金（现金）' },
    { id: '4', text: '保函（银行）' },
    { id: '5', text: '保函（书面）' }
  ],

  // 携带方式
  carryModeEn: [
    { id: '1', text: 'Cargo Transportation(货运)' },
    { id: '2', text: 'Hand-carry(随身携带)' }
  ],

  // 货物用途
  gdsUseEn: [
    { id: '1', text: 'Exhibitions and Fairs(展会和交易会货物)' },
    { id: '2', text: 'Professional Equipments(专业设备)' },
    { id: '3', text: 'Commercial Samples(商业样品)' },
    { id: '4', text: 'Others(其他)' }
  ],

  // 运输方式
  transModeEn: [
    { id: '1', text: 'Waterway Transportation(水路)' },
    { id: '2', text: 'Air Transportation(航空)' },
    { id: '3', text: 'Highway Transportation(公路)' },
    { id: '4', text: 'Railway Transportation(铁路)' },
    { id: '5', text: 'Other Transportation(其它)' }
  ],

  // 复核状态
  checkStatus: [
    { id: '', text: '全部' },
    { id: '1', text: '制单' },
    { id: '2', text: '待复核' },
    { id: '3', text: '已复核' },
    { id: '4', text: '退单' }
  ]
}

export function idToText (dataSourceName, id) {
  const list = dataSource[dataSourceName] || []
  const item = list.find(el => el.id === id) || {}
  return item.text || id
}

export function idToTextFormatter (dataSourceName) {
  return (row, column, cellValue, index) => {
    return idToText(dataSourceName, cellValue)
  }
}

export default dataSource
