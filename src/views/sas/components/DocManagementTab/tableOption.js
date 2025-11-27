const data = {
  extraGroup: [
    { key: 'Refresh', label: '刷新', type: 'primary', icon: 'el-icon-refresh' },
    { key: 'Add', label: '上传', type: 'primary', icon: 'el-icon-plus' },
    { key: 'Edit', label: '修改', type: 'primary', icon: 'el-icon-edit' },
    // { key: 'View', label: '查看', type: 'primary', icon: 'el-icon-edit' },
    { key: 'Delete', label: '删除', type: 'primary', icon: 'el-icon-delete' },
    { key: 'ViewPdf', label: '单证查阅', type: 'primary' },
    // { key: 'Export', label: '导出', type: 'primary', icon: 'el-icon-copy-document' },
    { key: 'Download', label: '批量下载', type: 'primary', icon: 'el-icon-download' },
  ],
  actionColumns: [
    { label: '查阅', key: 'View' },
  ],
  columns: [
    { prop: 'seqNo', label: '业务单据编号', align: 'center', width: 150 },
    { prop: 'edocCodeNm', label: '单证类型', minWidth: '120', align: 'center' },
    { prop: 'fileName', label: '文件名称', align: 'center', width: 300, showOverflowTooltip: true },
    {
      prop: 'isSecret',
      label: '是否保密',
      align: 'center',
      width: 80,
      formatter: (row, column, cellValue, index) => {
        return { '0': '否', '1': '是' }[cellValue] || cellValue
      }
    },
    { prop: 'usefullDate', label: '单证有效期', align: 'center' },
    { prop: 'createTime', label: '上传日期', align: 'center' },
    { prop: 'createBy', label: '上传人', align: 'center' },
    // { prop: 'seqNoReal', label: '统一编号', align: 'center', width: 170 },
    // { prop: 'transferTradeCode', label: '单证所属', align: 'center' },
    // { prop: 'decTypeNm', label: '可申报类别', align: 'center', width: '90' },
    // { prop: 'chgTmsCnt', label: '变更报核次数', align: 'center' },
    // { prop: 'acmpFormFilePath', label: '文件存储位置', align: 'center', width: 150, showOverflowTooltip: true },
    // { prop: 'rmk', label: '备注', align: 'center', width: 150, showOverflowTooltip: true }
  ],
}

export default data
