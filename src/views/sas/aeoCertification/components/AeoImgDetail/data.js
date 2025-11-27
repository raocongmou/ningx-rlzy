const data = {
  form: [
    {
      name: 'shipmentdate',
      groupName: ['invtDclTimeStart', 'invtDclTimeEnd'],
      label: '申报时间',
      type: 'daterange', // 字段类型 [text, select, radio, hidden]
      value: ''
    },
    {
      name: 'aeoType',
      label: '资料类型',
      type: 'filterSelect',
      value: '1',
      dictionary: 'AEO_GROUP_TYPE',
      rules: [
        { 'required': true, 'message': '资料类型不能为空', 'trigger': 'blur' }
      ]
    },
    {
      name: 'entPoNo',
      label: '订单编号',
      type: 'text',
      value: '',
    },
    {
      name: 'originalGdsMtnoImg',
      label: '企业原始料号',
      type: 'text',
      value: '',
    },
    {
      name: 'putrecSeqnoImg',
      label: '备案序号',
      type: 'text',
      value: '',
    },
  ],
  tableData: {
    columns: [
      { type: 'index', label: '序号', width: '50', align: 'center' },
      { prop: 'entPoNo', label: '订单编号', align: 'center', minWidth: '120', showByAeoType: '3,4' },
      { prop: 'putrecNo', label: '手(账)册编号', align: 'center', minWidth: '120' },
      { prop: 'originalGdsMtnoImg', label: '料件原始料号', align: 'center', minWidth: '120', showByAeoType: '1,3' },
      { prop: 'putrecSeqnoImg', label: '料件备案序号', align: 'center', minWidth: '120' },
      { prop: 'gdsMtnoImg', label: '料件商品料号', align: 'center', minWidth: '120' },
      { prop: 'gdecdImg', label: '料件商品编码', align: 'center', minWidth: '120' },
      { prop: 'gdsNm', label: '商品名称', align: 'center', minWidth: '120' },
      { prop: 'dclQtyImg', label: '申报数量', align: 'center', minWidth: '120' },
      { prop: 'lawfQtyImg', label: '法定数量', align: 'center', minWidth: '120' },
      { prop: 'secdLawfQtyImg', label: '第二法定数量', align: 'center', minWidth: '120' },
    ]
  },
  tableData2: {
    columns: [
      { type: 'index', label: '序号', width: '50', align: 'center' },
      { prop: 'putrecNo', label: '手(账)册编号', align: 'center', minWidth: '120' },
      { prop: 'originalGdsMtnoImg', label: '料件原始料号', align: 'center', minWidth: '120' },
      { prop: 'putrecSeqnoImg', label: '料件备案序号', align: 'center', minWidth: '120' },
      { prop: 'gdsMtnoImg', label: '料件商品料号', align: 'center', minWidth: '120' },
      { prop: 'gdecdImg', label: '料件商品编码', align: 'center', minWidth: '120' },
      { prop: 'gdsNm', label: '商品名称', align: 'center', minWidth: '120' },
      { prop: 'dclQtyImg', label: '申报数量', align: 'center', minWidth: '120' },
      { prop: 'lawfQtyImg', label: '法定数量', align: 'center', minWidth: '120' },
      { prop: 'secdLawfQtyImg', label: '第二法定数量', align: 'center', minWidth: '120' },
      { prop: 'invtNo', label: '清单序号', align: 'center', minWidth: '120' },
      { prop: 'invtDclTime', label: '清单申报日期', align: 'center', minWidth: '160' },
      { prop: 'mtpckEndprdMarkcd', label: '料件成品标志', align: 'center', minWidth: '120' },
      { prop: 'vrfredFlag', label: '核减项', align: 'center', minWidth: '120' },
      { prop: 'putrecSeqnoExg', label: '成品备案序号', align: 'center', minWidth: '120' },
      { prop: 'ucnsVerno', label: '单耗版本号', align: 'center', minWidth: '120' },
      { prop: 'dclQtyExg', label: '成品申报数量', align: 'center', minWidth: '120' },
      { prop: 'entPoNo', label: '订单编号', align: 'center', minWidth: '120' },
    ]
  }
}

export default data
