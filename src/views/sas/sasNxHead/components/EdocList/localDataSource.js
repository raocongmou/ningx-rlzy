const dataSource = {
  edocType: [
    { id: '00000001', text: '发票' },
    { id: '00000004', text: '合同' },
    { id: '00000005', text: '其他1' },
    { id: '00000006', text: '其他2' },
    { id: '00000007', text: '其他3' },
    { id: '00000009', text: '申请表' },
    { id: '00000010', text: '委托书及代理协议' },
    { id: '00000011', text: '情况说明' },
    { id: '00000012', text: '相关证明文件' }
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
