export default function () {
  return {
    btnGroup: [
      { key: 'Refresh', label: '刷新', type: 'primary' },
      { key: 'Export', label: '导出EXCEL', type: 'primary', icon: 'el-icon-download' },
    ],
    form: [
      { type: 'text', name: 'ataNo', label: 'ATA单证册号' },
      { type: 'text', name: 'impVouchNo', label: '进境凭证号' },
      { type: 'select',
        name: 'gdsUse',
        label: '货物用途',
        value: '',
        valueList: [
          { id: '1', text: '展览会和交易会货物' },
          { id: '2', text: '专业设备' },
          { id: '3', text: '商业样品' },
          { id: '4', text: '其他' }
        ] },
      { type: 'select',
        name: 'transMode',
        label: '运输方式',
        value: '',
        valueList: [
          { id: '1', text: '航空运输' },
          { id: '2', text: '水路运输' },
          { id: '3', text: '公路运输' },
          { id: '4', text: '铁路运输' },
          { id: '5', text: '其它运输' }
        ] },
      { type: 'text', name: 'gName', label: '商品名称（中文）' }
    ],
    columns: [
      { minWidth: '100', prop: 'ataNo', label: 'ATA单证册号', align: 'center' },
      { minWidth: '100', prop: 'impVouchNo', label: '进境凭证号', align: 'center' },
      { minWidth: '100', prop: 'gdsUse', label: '货物用途', align: 'center' },
      { minWidth: '100', prop: 'transMode', label: '运输方式', align: 'center' },
      { minWidth: '60', prop: 'gNo', label: '序号', align: 'center' },
      { minWidth: '100', prop: 'gNameE', label: '商品名称（英文）', align: 'center' },
      { minWidth: '100', prop: 'gName', label: '商品名称（中文）', align: 'center' },
      { minWidth: '100', prop: 'originCountryE', label: '原产国（英文）', align: 'center' },
      { minWidth: '100', prop: 'originCountry', label: '原产国（中文）', align: 'center' },
      { minWidth: '80', prop: 'qty', label: '申报数量', align: 'center' },
      { minWidth: '80', prop: 'unit', label: '计量单位', align: 'center' },
      { minWidth: '80', prop: 'gWeight', label: '重量（KG）', align: 'center' },
      { minWidth: '100', prop: 'currE', label: '成交币制（英文）', align: 'center' },
      { minWidth: '100', prop: 'curr', label: '成交币制（中文）', align: 'center' },
      { minWidth: '80', prop: 'qPrice', label: '申报单价', align: 'right' }
    ]
  }
}
