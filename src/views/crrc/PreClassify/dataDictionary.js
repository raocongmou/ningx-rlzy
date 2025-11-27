const DICT = {}
// 单据状态
DICT.chkStatus = [
  { id: '1', text: '新增' },
  { id: '2', text: '要素补充' },
  { id: '3', text: '归类待确认' },
  { id: '4', text: '归类确认' },
  { id: '5', text: '归类完成' },
]
// 复核状态
DICT.reviewrStatus = [
  { id: '0', text: '制单' },
  { id: '1', text: '待复核' },
  { id: '2', text: '已复核' },
  { id: '3', text: '退单' },
  { id: '4', text: '申报' },
  { id: '5', text: '撤回' }
]

// 货代校对状态
DICT.approveStatus = [
  { id: '1', text: '校对申请' },
  { id: '2', text: '通过' },
  { id: '3', text: '退单' },
]

export function dictFilter (dictName, value) {
  const res = DICT[dictName].find(item => item.id === value)
  return res ? res.text : value
}

export default DICT
