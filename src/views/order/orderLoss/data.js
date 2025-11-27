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
      name: 'gMtno',
      label: '企业成品料号',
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
    { prop: 'gdsSeqno', label: '序号', width: '60', align: 'center' },
    { prop: 'ordNo', label: '订单编号', width: '100', align: 'center' },
    { prop: 'gMtno', label: '企业成品料号', width: '100', align: 'center' },
    { prop: 'gdsMtno', label: '成品料号', align: 'center' },
    { prop: 'ucnsVerno', label: 'BOM版本' },
    { prop: 'exgGdsNm', label: '成品名称', width: '120', showOverflowTooltip: true },
    { prop: 'entImgMtno', label: '企业料件料号', width: '100', align: 'center' },
    { prop: 'mtpckMtno', label: '料件料号', align: 'center' },
    { prop: 'imgGdsNm', label: '料件名称', width: '120', showOverflowTooltip: true },
    { prop: 'ucnsQty', label: '企业单耗数量', width: '100', align: 'center' },
    { prop: 'netUseupQty', label: '企业净耗数量', width: '100', align: 'center' },
    { prop: 'tgblLossRate', label: '有形损耗率', width: '90', align: 'center' },
    { prop: 'intgbLossRate', label: '无形损耗率', width: '90', align: 'center' },
    { prop: 'bondMtpckPrpr', label: '保税料件比例', width: '100', align: 'center' },
    { prop: 'etpsPreentNo', label: '企业预录入编号', width: '120', align: 'center' },
    { prop: 'rmk', label: '备注', width: '100', showOverflowTooltip: true },
    { prop: 'updateTime', label: '操作时间', width: '140', align: 'center' },
    { prop: 'createBy', label: '操作人员' },
  ],
  btnGroup: [
    { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
    { key: 'Save', label: '保存', type: 'primary' },
    { key: 'Import', label: '导入', type: 'primary', icon: 'el-icon-upload2' },
    { key: 'Export', label: '导出EXCEL', type: 'primary' },
  ],
}

export default data
