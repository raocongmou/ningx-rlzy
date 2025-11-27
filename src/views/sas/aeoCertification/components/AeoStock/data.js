import localDictionary from '../localDictionary.json'

const data = {
  form: [
    {
      name: 'stockDate',
      groupName: ['stockDateStart', 'stockDateEnd'],
      label: '出入库日期',
      type: 'daterange',
      value: ''
    },
    {
      name: 'mtpckEndprdMarkcd', // 字段名
      label: '成品/料件',
      type: 'select', // 字段类型 [text, select, radio, hidden]
      value: '',
      valueList: localDictionary.mtpckEndprdMarkcd
    },
    {
      name: 'stockTypecd',
      label: '资料类型',
      type: 'select',
      value: '',
      valueList: localDictionary.stockTypecd
    },
    {
      name: 'sasStockNo',
      label: '出入库单号',
      type: 'text',
      value: ''
    },
    {
      name: 'gdsMtno',
      label: '企业料号',
      type: 'text',
      value: ''
    },
    {
      name: 'bondInvtNo',
      label: '核注清单',
      type: 'text',
      value: ''
    },
    {
      name: 'putrecSeqno',
      label: '备案序号',
      type: 'text',
      value: ''
    },
    {
      name: 'entPoNo',
      label: '订单编号',
      type: 'text',
      value: ''
    },
    {
      name: 'relationBondInvt',
      label: '是否关联清单',
      type: 'select',
      value: '',
      valueList: localDictionary.relationBondInvt
    },
  ],
  tableData: {
    columns: [
      { type: 'index', label: '序号', width: '50', align: 'center' },
      {
        prop: 'stockTypecd',
        label: '出入库类型',
        align: 'center',
        minWidth: '120',
        formatter (row, col, value, index) {
          return value ? { 'E': '出库', 'I': '入库' }[value] : ''
        }
      },
      { prop: 'stockDate', label: '出入库日期', align: 'center', minWidth: '160' },
      { prop: 'sasStockNo', label: '出入库单号', align: 'center', minWidth: '160' },
      { prop: 'storageType', label: '库别', align: 'center', minWidth: '120' },
      { prop: 'dept', label: '部门', align: 'center', minWidth: '120' },
      { prop: 'storageKeeper', label: '库管理员', align: 'center', minWidth: '120' },
      { prop: 'createTime', label: '录入时间', align: 'center', minWidth: '160' },
      { prop: 'bondInvtNo', label: '核注清单', align: 'center', minWidth: '120' },
      { prop: 'invtNo', label: '核注清单序号', align: 'center', minWidth: '120' },
      { prop: 'decDocNo', label: '资料编号', align: 'center', minWidth: '120' },
      { prop: 'insideNo', label: '项号(内部通知)', align: 'center', minWidth: '120' },
    ]
  },
}

export default data
