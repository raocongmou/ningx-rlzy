const dataSource = {
  ieFlag: [
    { id: 'I', text: '进口' },
    { id: 'E', text: '出口' }
  ],
  applyType: [
    { id: '1', text: '有纸' },
    { id: '2', text: '无纸' }
  ],
  feeMark: [
    { id: '1', text: '率' },
    { id: '2', text: '单价' },
    { id: '3', text: '总价' }
  ],
  yesNo: [
    { id: '0', text: '否' },
    { id: '1', text: '是' }
  ],
  yesNoFull: [
    { id: '', text: '-请选择-' },
    { id: '0', text: '0-否' },
    { id: '1', text: '1-是' }
  ],
  // 复核状态
  checkStatus: [
    { id: '', text: '全部' },
    { id: '1', text: '制单' },
    { id: '2', text: '待复核' },
    { id: '3', text: '已复核' },
    { id: '4', text: '退单' }
  ],
  // 是否按规定递交《减免税货物使用状况报告书》
  hasSpecFile: [
    { id: '1', text: '需要递交，已经递交' },
    { id: '2', text: '需要递交，暂未递交' },
    { id: '4', text: '不需递交' }
  ],
  // 解除监管类型
  jcUseType: [
    { id: '1', text: '提前' },
    { id: '2', text: '到期' }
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
