export default function () {
  return {
    btnGroup: [
      { key: 'Refresh', label: '刷新', type: 'primary' },
      { key: 'GetEASData', label: 'EAS获取数据', type: 'primary', icon: 'el-icon-s-platform' },
      { key: 'Import', label: '导入', type: 'primary', icon: 'el-icon-upload2' },
      { key: 'Export', label: '导出EXCEL', type: 'primary', icon: 'el-icon-download' },
    ],
    form: [
      { type: 'text', name: 'projectNo', label: '项目号', value: '' },
      { type: 'text', name: 'projectName', label: '项目名称', value: '' },
      { type: 'text', name: 'trackNo', label: '跟踪号', value: '' },
      { type: 'text', name: 'warehouseOutNo', label: '出库单号', value: '' },
      { type: 'text', name: 'warehouseOutRow', label: '出库单行号' },
      { type: 'daterange', name: 'warehouseOutTime', label: '成品出库日期' },
      { type: 'text', name: 'pduMtno', label: '成品货号' },
      { type: 'text', name: 'pduNm', label: '成品名称' },
      { type: 'text', name: 'pduSpcfModelDesc', label: '规格型号' },
      { type: 'text', name: 'salesOrderNo', label: '销售订单号' },
      { type: 'text', name: 'warehouse', label: '仓库' }
    ],
    columns: [
      { minWidth: '80', prop: 'projectNo', label: '项目号', align: 'center' },
      { minWidth: '120', prop: 'projectName', label: '项目名称', align: 'center' },
      { minWidth: '80', prop: 'trackNo', label: '跟踪号', align: 'center' },
      { minWidth: '80', prop: 'warehouseOutNo', label: '出库单号', align: 'center' },
      { minWidth: '80', prop: 'warehouseOutRow', label: '出库单行号', align: 'center' },
      { minWidth: '120', prop: 'warehouseOutTime', label: '成品出库日期', align: 'center' },
      { minWidth: '80', prop: 'pduMtno', label: '成品货号', align: 'center' },
      { minWidth: '120', prop: 'pduNm', label: '成品名称', align: 'center' },
      { minWidth: '120', prop: 'pduSpcfModelDesc', label: '规格型号', align: 'center' },
      { minWidth: '80', prop: 'qty', label: '数量', align: 'center' },
      { minWidth: '60', prop: 'unit', label: '计量单位', align: 'center' },
      { minWidth: '80', prop: 'salesOrderNo', label: '销售订单号', align: 'center' },
      { minWidth: '100', prop: 'salesOrderRow', label: '销售订单行号', align: 'center' },
      { minWidth: '100', prop: 'warehouse', label: '仓库', align: 'center' },
      { minWidth: '80', prop: 'location', label: '库位', align: 'center' }
    ]
  }
}
