export default function () {
  return {
    btnGroup: [
      { key: 'Refresh', label: '刷新', type: 'primary' },
      { key: 'WarningSetting', label: '预警设置', type: 'primary', icon: 'el-icon-s-platform' },
      { key: 'Push', label: '推送', type: 'primary', icon: 'el-icon-upload2' },
      { key: 'Export', label: '导出', type: 'primary', icon: 'el-icon-download' },
    ],
    form: [
      { type: 'text', name: 'entryId', label: '报关单编号', value: '' },
      { type: 'daterange', name: 'dclTime', label: '申报日期', value: '' },
      { type: 'text', name: 'gdecd', label: '商品编码', value: '' },
      { type: 'text', name: 'proName', label: '物资编码', value: '' },
      { type: 'text', name: 'gdsNm', label: '商品名称' },
      {
        type: 'select',
        name: 'tax',
        label: '已征税',
        value: '1',
        valueList: [{ text: '未征税', id: '1' }, { text: '已征税', id: '2' }],
      },
    ],
    columns: [
      { minWidth: '100', prop: 'entryId', label: '报关单编号', align: 'center' },
      { minWidth: '120', prop: 'dclTime', label: '申报日期', align: 'center' },
      { minWidth: '100', prop: 'etpsPreentNo', label: '业务单据编号', align: 'center' },
      { minWidth: '100', prop: 'proName', label: '项目名称', align: 'center' },
      { minWidth: '100', prop: 'contrNo', label: '合同协议号', align: 'center' },
      { minWidth: '140', prop: 'tradeModeName', label: '监管方式', align: 'center' },
      { minWidth: '100', prop: 'iePortName', label: '进出境关别', align: 'center' },
      { minWidth: '120', prop: 'ieDate', label: '进出口日期', align: 'center' },
      { minWidth: '120', prop: 'taxDate', label: '征税日期', align: 'center' },
    ],
  }
}
