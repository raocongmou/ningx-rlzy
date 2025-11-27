const data = {
  searchForm: [
    {
      name: 'ordNo',
      label: '订单编号',
      type: 'text'
    },
    {
      name: 'gdsMtno',
      label: '成品料号',
      type: 'text'
    },
    {
      name: 'inputDate',
      groupName: ['createTimeStart', 'createTimeEnd'],
      label: '操作时间',
      type: 'daterange'
    },
    {
      name: 'isRelateEml', // 字段名
      label: '是否关联手册',
      type: 'select',
      value: '',
      valueList: [
        {
          value: '',
          label: '全部'
        },
        {
          value: '0',
          label: '未关联'
        },
        {
          value: '1',
          label: '已关联'
        },
      ],
    },
  ],
  columns: [
    { prop: 'gdsSeqno', label: '序号' },
    { prop: 'ordNo', label: '订单编号' },
    { prop: 'gdsMtno', label: '企业成品料号' },
    { prop: 'ucnsVerno', label: 'BOM版本' },
    { prop: 'ordQty', label: '订单数量' },
    { prop: 'ordWei', label: '订单重量' },
    { prop: 'custNm', label: '客户名称' },
    { prop: 'ordDate', label: '接单日期' },
    { prop: 'shipDate', label: '出货日期' },
    { prop: 'status', label: '状态' },
    { prop: 'rmk', label: '备注' },
    { prop: 'updateTime', label: '操作时间' },
    { prop: 'createBy', label: '操作人员' },
    { prop: 'etpsPreentNo', label: '企业预录入编号' },
    { prop: 'compTime', label: '计算时间' },
  ],
  btnGroup: [
    { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
    { key: 'Save', label: '保存', type: 'primary' },
    { key: 'Import', label: '导入文件', type: 'primary', icon: 'el-icon-upload2' },
    { key: 'Export', label: '输出文件', type: 'primary' },
    { key: 'Calc', label: '订单单耗计算', type: 'primary' },
    { key: 'Build', label: '手册一键生成', type: 'primary' },
  ],
}

export default data
