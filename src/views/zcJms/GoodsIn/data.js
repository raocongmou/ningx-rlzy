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
      { type: 'text', name: 'warehouseInNo', label: '入库单号', value: '' },
      { type: 'text', name: 'warehouseInRow', label: '入库单行号' },
      { type: 'daterange', name: 'warehouseInTime', label: '入库日期' },
      { type: 'text', name: 'gdsMtno', label: '物料编码' },
      { type: 'text', name: 'gdsNm', label: '物料名称' },
      { type: 'text', name: 'gdsSpcfModelDesc', label: '规格型号' },
      { type: 'text', name: 'purchaseOrderNo', label: '采购订单号' },
      { type: 'text', name: 'warehouse', label: '仓库' }
    ],
    columns: [
      { minWidth: '100', prop: 'projectNo', label: '项目号', align: 'center' },
      { minWidth: '120', prop: 'projectName', label: '项目名称', align: 'center' },
      { minWidth: '100', prop: 'trackNo', label: '跟踪号', align: 'center' },
      { minWidth: '100', prop: 'warehouseInNo', label: '入库单号', align: 'center' },
      { minWidth: '100', prop: 'warehouseInRow', label: '入库单行号', align: 'center' },
      { minWidth: '140', prop: 'warehouseInTime', label: '入库日期', align: 'center' },
      { minWidth: '100', prop: 'gdsMtno', label: '物料编码', align: 'center' },
      { minWidth: '120', prop: 'gdsNm', label: '物料名称', align: 'center' },
      { minWidth: '120', prop: 'gdsSpcfModelDesc', label: '规格型号', align: 'center' },
      { minWidth: '80', prop: 'qty', label: '数量', align: 'center' },
      { minWidth: '80', prop: 'unit', label: '计量单位', align: 'center' },
      { minWidth: '100', prop: 'purchaseOrderNo', label: '采购订单号', align: 'center' },
      { minWidth: '100', prop: 'purchaseOrderRow', label: '采购订单行号', align: 'center' },
      { minWidth: '100', prop: 'warehouse', label: '仓库', align: 'center' },
      { minWidth: '80', prop: 'location', label: '库位', align: 'center' }
    ]
  }
}
