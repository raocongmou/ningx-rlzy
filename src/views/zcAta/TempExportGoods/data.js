export default function () {
  return {
    btnGroup: [
      { key: 'Refresh', label: '刷新', type: 'primary' },
      { key: 'Export', label: '导出EXCEL', type: 'primary', icon: 'el-icon-download' },
    ],
    form: [
      { type: 'text', name: 'ataNo', label: 'ATA单证册号' },
      { type: 'text', name: 'appName', label: '申请人名称' },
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
          { id: '1', text: '货运（航空运输）' },
          { id: '2', text: '货运（水路运输）' },
          { id: '3', text: '货运（公路运输）' },
          { id: '4', text: '货运（铁路运输）' },
          { id: '5', text: '随身携带（航空运输）' },
          { id: '6', text: '随身携带（水路运输）' },
          { id: '7', text: '随身携带（公路运输）' },
          { id: '8', text: '随身携带（铁路运输）' }
        ] },
      { type: 'text', name: 'gName', label: '货物品名、标记及号码（中文）' },
      { type: 'text', name: 'gNameE', label: '货物品名、标记及号码（英文）' }
    ],
    columns: [
      { minWidth: '100', prop: 'ataNo', label: 'ATA单证册号', align: 'center' },
      { minWidth: '100', prop: 'appName', label: '申请人名称', align: 'center' },
      { minWidth: '100', prop: 'gdsUse', label: '货物用途', align: 'center' },
      { minWidth: '100', prop: 'transMode', label: '运输方式', align: 'center' },
      { minWidth: '60', prop: 'gNo', label: '项号', align: 'center' },
      { minWidth: '200', prop: 'gName', label: '货物品名、标记及号码（中文）', align: 'center' },
      { minWidth: '200', prop: 'gNameE', label: '货物品名、标记及号码（英文）', align: 'center' },
      { minWidth: '80', prop: 'gQty', label: '数量', align: 'center' },
      { minWidth: '80', prop: 'gUnit', label: '数量单位', align: 'center' },
      { minWidth: '100', prop: 'gWetVol', label: '重量或体积', align: 'center' },
      { minWidth: '80', prop: 'wUnit', label: '计量单位', align: 'center' },
      { minWidth: '100', prop: 'gTotal', label: '价值（CNY）', align: 'right' },
      { minWidth: '100', prop: 'originCountry', label: '原产国', align: 'center' }
    ]
  }
}
