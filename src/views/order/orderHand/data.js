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
  FormData: [
    {
      name: 'f0',
      label: '订单编号',
      type: 'text'
    },
    {
      name: 'f1',
      label: '成品料号',
      type: 'text'
    },
    {
      name: 'f2',
      label: 'BOM版本',
      type: 'text'
    },
    {
      name: 'f3',
      label: '客户名称',
      type: 'text'
    },
    {
      name: 'f4',
      label: '接单日期',
      type: 'date'
    },
    {
      name: 'f5',
      label: '出货日期',
      type: 'date'
    },
    {
      name: 'f6',
      label: '订单数量',
      type: 'text'
    },
    {
      name: 'f7',
      label: '订单重量',
      type: 'text'
    },
    {
      name: 'f8',
      label: '备注',
      type: 'text'
    },
    {
      name: 'f9',
      label: '备注',
      type: 'text'
    },
    {
      name: 'f10',
      label: '企业预录入编号',
      type: 'text'
    },
    {
      name: 'f11',
      label: '操作人员',
      type: 'text'
    },
    {
      name: 'f12',
      label: '操作时间',
      type: 'text'
    },
  ],
  columns: [
    { prop: 'gdsSeqno', label: '序号', width: '60px' },
    { prop: 'ordNo', label: '订单编号', width: '80px' },
    { prop: 'etpsPreentNo', label: '企业预录入编号', width: '110px' },
    { prop: 'gdsMtno', label: '企业成品料号', width: '110px' },
    { prop: 'ucnsVerno', label: 'BOM版本', width: '80px' },
    { prop: 'ordQty', label: '订单数量', width: '80px' },
    { prop: 'ordWei', label: '订单重量', width: '80px' },
    { prop: 'custNm', label: '客户名称', width: '100px' },
    { prop: 'ordDate', label: '接单日期', width: '100px' },
    { prop: 'shipDate', label: '出货日期', width: '100px' },
    { prop: 'status', label: '状态', width: '80px' },
    { prop: 'rmk', label: '备注', width: '100px' },
    { prop: 'updateTime', label: '操作时间', width: '100px' },
    { prop: 'createBy', label: '操作人员', width: '100px' },
    { prop: 'compTime', label: '计算时间', width: '100px' },
  ],
  btnGroup: [
    { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
    { key: 'Save', label: '保存', type: 'primary' },
    { key: 'Import', label: '导入', type: 'primary', icon: 'el-icon-upload2' },
    { key: 'Export', label: '导出EXCEL', type: 'primary' },
    { key: 'Calc', label: '手册成品/料件/单耗计算', type: 'primary' },
  ],
}

export default data
