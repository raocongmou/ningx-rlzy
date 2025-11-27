export default function () {
  return {
    btnGroup: [
      { key: 'Refresh', label: '刷新', type: 'primary' },
      { key: 'Export', label: '导出EXCEL', type: 'primary', icon: 'el-icon-download' },
    ],
    form: [
      { type: 'text', name: 'ataNo', label: 'ATA单证册号' },
      { type: 'text', name: 'appDepart', label: '申请单位' },
      { type: 'text', name: 'appReason', label: '申请事由' },
      { type: 'text', name: 'letNo', label: '保函编号' },
      { type: 'select',
        name: 'appCont',
        label: '申请内容',
        value: '',
        valueList: [
          { id: '1', text: '投标保函' },
          { id: '2', text: '税款保函' },
          { id: '3', text: '履约保函' },
          { id: '4', text: '质保金保函' },
          { id: '5', text: '进度款保函' },
        ] },
      { type: 'text', name: 'appLimit', label: '期限（个月）' },
      { type: 'text', name: 'assBank', label: '担保银行' }
    ],
    columns: [
      { minWidth: '60', type: 'index', label: '序号', align: 'center' },
      { minWidth: '100', prop: 'ataNo', label: 'ATA单证册号', align: 'center' },
      { minWidth: '80', prop: 'appDate', label: '申请时间', align: 'center' },
      { minWidth: '100', prop: 'appDepart', label: '申请单位', align: 'center' },
      { minWidth: '120', prop: 'appReason', label: '申请事由', align: 'center' },
      { minWidth: '120', prop: 'appCont', label: '申请内容', align: 'center' },
      { minWidth: '100', prop: 'appLimit', label: '期限（个月）', align: 'center' },
      { minWidth: '100', prop: 'conTotal', label: '合同总价', align: 'right' },
      { minWidth: '100', prop: 'appMoney', label: '申请金额', align: 'right' },
      { minWidth: '100', prop: 'notes', label: '备注', align: 'center' },
      { minWidth: '100', prop: 'letNo', label: '保函编号', align: 'center' },
      { minWidth: '100', prop: 'assBank', label: '担保银行', align: 'center' },
      { minWidth: '80', prop: 'outDate', label: '出境日期', align: 'center' },
      { minWidth: '100', prop: 'preBackDate', label: '预计返回日期', align: 'center' },
      { minWidth: '80', prop: 'dlyDate', label: '延期日期', align: 'center' },
      { minWidth: '80', prop: 'backDate', label: '返回日期', align: 'center' }
    ]
  }
}
