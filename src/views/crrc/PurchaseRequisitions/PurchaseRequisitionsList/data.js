import localDictionary from '../localDictionary.json'

const data = {
  form: [
    { type: 'text', name: 'seqNo', label: '业务单据号' },
    { type: 'text', name: 'proNo', label: '项目号' },
    { type: 'text', name: 'conNo', label: '合同号' },
    { type: 'text', name: 'purchaseNo', label: '销售订单编号' },
    {
      name: 'takeDate',
      groupName: ['takeDateBegin', 'takeDateEnd'],
      label: '出货日期',
      type: 'daterange',
    },
    { type: 'text', name: 'overseasCEname', label: '境外收发货人名称' },
    {
      type: 'select',
      value: '',
      name: 'isSendDec',
      label: '已推送申报',
      valueList: localDictionary.isAll,
    },
  ],
  columns: [
    { minWidth: '100', prop: 'isSendDecNm', label: '已推送申报' },
    { minWidth: '100', prop: 'seqNo', label: '业务单据号' },
    // { minWidth: '100', prop: 'proNo', label: '项目号' },
    // { minWidth: '100', prop: 'conNo', label: '合同号' },
    { minWidth: '120', prop: 'overseasCEname', label: '境外收发货人名称' },
    { minWidth: '120', prop: 'overseasCDir', label: '境外收发货人地址' },
    { minWidth: '140', prop: 'takeDate', label: '出货日期' },
    { minWidth: '140', prop: 'isSendDecDate', label: '报关申请日期' },
  ],
}
export default data
