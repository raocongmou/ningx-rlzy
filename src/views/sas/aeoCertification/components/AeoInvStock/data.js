import localDictionary from '../localDictionary.json'

const data = {
  form: [
    {
      name: 'invtDclTime',
      groupName: ['invtDclTimeStart', 'invtDclTimeEnd'],
      label: '申报时间',
      type: 'daterange', // 字段类型 [text, select, radio, hidden]
      value: ''
    },
    {
      name: 'entryType',
      label: '报关单类型',
      type: 'select',
      value: '',
      valueList: localDictionary.entryType,
    },
    {
      name: 'bondInvtNo',
      label: '核注清单',
      type: 'text',
      value: '',
    },
    {
      name: 'mtpckEndprdMarkcd',
      label: '料件/成品标识',
      type: 'select',
      value: '',
      valueList: localDictionary.mtpckEndprdMarkcd,
    },
    {
      name: 'isRelation',
      label: '可供关联之核注清单',
      type: 'select',
      value: '',
      valueList: [
        { 'value': '', 'label': '全部' },
        { 'value': 'Y', 'label': '是' },
        { 'value': 'N', 'label': '否' },
      ],
    },
  ],
  tableData: {
    columns: [
      { type: 'index', label: '序号', width: '50', align: 'center' },
      { prop: 'bondInvtNo', label: '核注清单', align: 'center', minWidth: '160' },
      { prop: 'invtNo', label: '核注清单序号', align: 'center', minWidth: '120' },
      { prop: 'putrecSeqno', label: '备案序号', align: 'center', minWidth: '120' },
      { prop: 'gdsMtno', label: '商品料号', align: 'center', minWidth: '120' },
      { prop: 'gdecd', label: '商品编号', align: 'center', minWidth: '120' },
      { prop: 'gdsNm', label: '商品名称', align: 'center', minWidth: '160', showOverflowTooltip: true },
      { prop: 'sumDclQty', label: '申报数量', align: 'center', minWidth: '120' },
      { prop: 'stockQty', label: '已关联申报数量', align: 'center', minWidth: '120' },
      { prop: 'supvModecdName', label: '监管方式', align: 'center', minWidth: '120' },
      { prop: 'invtDclTime', label: '申报时间', align: 'center', minWidth: '160' },
      { prop: 'mtpckEndprdMarkcd', label: '料件/成品标识', align: 'center', minWidth: '120' },
      { prop: 'entryType', label: '报关单类型', align: 'center', minWidth: '120' },
    ]
  },
  tableData2: {
    columns: [
      { type: 'index', label: '序号', width: '50', align: 'center' },
      { prop: 'sasStockNo', label: '出入库单号', align: 'center', minWidth: '120' },
      { prop: 'gdsSeqno', label: '出入库序号', align: 'center', minWidth: '120' },
      { prop: 'stockDate', label: '出入库日期', align: 'center', minWidth: '160' },
      {
        prop: 'stockTypecd',
        label: '出入库类型',
        align: 'center',
        minWidth: '120',
        formatter (row, col, value, index) {
          return value ? { 'E': '出库', 'I': '入库' }[value] : ''
        }
      },
      {
        prop: 'mtpckEndprdMarkcd',
        label: '成品/料件标识',
        align: 'center',
        minWidth: '120',
        formatter (row, col, value, index) {
          return value ? { 'E': '成品', 'I': '料件' }[value] : ''
        }
      },
      { prop: 'gdsMtno', label: '企业料号', align: 'center', minWidth: '120' },
      { prop: 'gdecd', label: '商品编码', align: 'center', minWidth: '120' },
      { prop: 'gdsNm', label: '商品名称', align: 'center', minWidth: '120' },
      { prop: 'gdsMtnoName', label: '料号说明', align: 'center', minWidth: '120' },
      { prop: 'dclQty', label: '申报数量', align: 'center', minWidth: '120' },
      { prop: 'dclUnitnm', label: '单位', align: 'center', minWidth: '120' },
      { prop: 'bondInvtNo', label: '清单编号', align: 'center', minWidth: '120' },
      { prop: 'invtNo', label: '清单序号', align: 'center', minWidth: '120' },
      { prop: 'workOrderNo', label: '工单', align: 'center', minWidth: '120' },
      { prop: 'storageType', label: '库别', align: 'center', minWidth: '120' },
    ]
  }
}

export default data
