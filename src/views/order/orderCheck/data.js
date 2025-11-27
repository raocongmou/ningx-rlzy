const data = {
  searchForm: [
    {
      name: 'ordNo',
      label: '订单编号',
      type: 'text'
    },
    {
      name: 'etpsPreentNo',
      label: '企业预录入编号',
      type: 'text'
    },
    {
      name: 'inputDate',
      groupName: ['createTimeStart', 'createTimeEnd'],
      label: '操作时间',
      type: 'daterange'
    }
  ],
  columns: [
    { prop: 'gdsNo', label: '序号', width: '60px', align: 'center' },
    { prop: 'bondInvtNo', label: '核注清单', width: '80px', align: 'center' },
    { prop: 'gdsSeqno', label: '清单序号', width: '80px', align: 'center' },
    { prop: 'ordNo', label: '订单编号', width: '80px', align: 'center' },
    { prop: 'dclQty', label: '本次申报数量', width: '100px', align: 'center' },
    { prop: 'gdsMtno', label: '料号', width: '80px', align: 'center' },
    {
      prop: 'mtpckEndprdMarkcd',
      label: '料件成品标志',
      formatter (row, column) {
        return row.mtpckEndprdMarkcd === 'I' ? '料件' : '成品'
      },
      width: '110px',
      align: 'center'
    },
    { prop: 'dclTime', label: '申报日期', width: '100px', align: 'center' },
    { prop: 'status', label: '状态', width: '60px', align: 'center' },
    { prop: 'rmk', label: '备注' },
    { prop: 'updateTime', label: '操作时间', width: '100px', align: 'center' },
    { prop: 'createBy', label: '操作人员', width: '80px', align: 'center' },
  ],
  btnGroup: [
    { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
    { key: 'Save', label: '保存', type: 'primary' },
    { key: 'Import', label: '导入', type: 'primary', icon: 'el-icon-upload2' },
    { key: 'Export', label: '导出EXCEL', type: 'primary' },
  ],
}

export default data
