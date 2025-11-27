const data = {
  searchForm: [
    {
      name: 'seqNo',
      label: '预录入统一编号',
      type: 'text',
      value: ''
    },
    {
      name: 'emlNo',
      label: '设备备案号',
      labelWidth: '130px',
      type: 'text',
      value: ''
    },
    {
      name: 'bizopEtpsno',
      label: '企业内部编号',
      type: 'text',
      value: ''
    },
    {
      name: 'reportYear',
      label: '使用年份',
      type: 'date',
      value: ''
    },
    {
      name: 'inputDate',
      groupName: ['dclTimeStart', 'dclTimeEnd'],
      label: '申报日期',
      type: 'daterange'
    },
    {
      name: 'inputDate2',
      groupName: ['inputTimeStart', 'inputTimeEnd'],
      label: '录入日期',
      type: 'daterange'
    }
  ],
  columns: [
    { prop: 'seqNo', label: '预录入统一编号' },
    { prop: 'emlNo', label: '设备备案号' },
    { prop: 'etpsPreentNo', label: '企业内部编号' },
    { prop: 'reportYear', label: '使用年份' },
    { prop: 'rcvgdEtpsno', label: '加工单位编码' },
    { prop: 'rcvgdEtpsNm', label: '加工单位名称' },
    { prop: 'chkStatus', label: '单据状态' },
    { prop: 'retChannel', label: '回执状态' },
    { prop: 'dclTime', label: '申报日期' },
    { prop: 'inputTime', label: '录入日期' },
  ],
  btnGroup: [
    // {key: 'Refresh', label: '刷新', type: 'primary', icon: 'el-icon-refresh'},
    { key: 'View', label: '查阅', type: 'primary', icon: 'el-icon-view' },
    { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
    { key: 'Edit', label: '修改', type: 'primary' },
    { key: 'Delete', label: '删除', type: 'danger', icon: 'el-icon-delete' },
    { key: 'Receipt', label: '查看回执', type: 'primary' },
  ],
}

export default data
