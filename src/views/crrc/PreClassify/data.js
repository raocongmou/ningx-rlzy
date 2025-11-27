import { dictFilter } from './dataDictionary'

const data = function (_this) {
  const disabled = ({ currentRow }) => {
    return !currentRow
  }
  const extraGroup = (auth) => [
    {
      auth: ['list'],
      key: 'Add',
      label: '新增',
      type: 'primary',
      icon: 'el-icon-circle-plus-outline',
      disabled () {
        return !_this.readOnly
      },
    },
    {
      auth: ['list'],
      key: 'Update',
      label: '修改',
      type: 'primary',
      icon: 'el-icon-edit',
      disabled ({ currentRow }) {
        return (currentRow || {}).chkStatus === '2' || !_this.readOnly
      },
    },
    {
      auth: ['elementsAdded'],
      key: 'FactorSupply',
      label: '要素补充',
      type: 'primary',
      icon: 'el-icon-pie-chart',
      disabled ({ currentRow }) {
        return (currentRow || {}).chkStatus !== '2'
      },
    },
    {
      auth: ['elementsAdded'],
      key: 'PreClassReview',
      label: '查看预归类过程',
      type: 'primary',
      icon: 'el-icon-pie-chart',
    },
    {
      auth: ['list', 'check'],
      key: 'PreClassification',
      label: '预归类',
      type: 'primary',
      icon: 'el-icon-s-claim',
      disabled ({ selectedRows }) {
        return !selectedRows || selectedRows.length === 0
      },
    },
    {
      auth: ['list', 'check'],
      key: 'PreClassReview',
      label: '查看预归类过程',
      type: 'primary',
      icon: 'el-icon-s-claim',
      disabled,
    },
    {
      auth: ['list'],
      key: 'BatchPreClassification',
      label: '批量预归类',
      type: 'primary',
      icon: 'el-icon-s-claim',
      disabled ({ selectedRows }) {
        return !selectedRows || selectedRows.length === 0
      },
    },
    {
      auth: ['list'],
      key: 'Import',
      label: '导入',
      type: 'primary',
      icon: 'el-icon-upload2',
    },
    {
      auth: ['list'],
      key: 'Export',
      label: '导出',
      type: 'primary',
      icon: 'el-icon-download',
      loading: false,
    },
    {
      auth: ['list'],
      key: 'ReviewStart',
      label: '提转复核',
      type: 'primary',
      icon: 'el-icon-s-check',
      disabled,
      // disabled ({ currentRow }) {
      //   return !(currentRow && !(currentRow.reviewrStatus && currentRow.reviewrStatus !== '0' && currentRow.reviewrStatus !== '3'))
      // },
    },

    // { auth: [''], key: 'Copy', label: '复制', type: 'primary', icon: 'el-icon-copy-document' },
    // { auth: [''], key: 'PreClassificationSetting', label: '归类设置', type: 'primary', icon: 'el-icon-edit-outline' },
    // { auth: [''], key: 'Change', label: '变更', type: 'primary', icon: 'el-icon-copy-document' }
  ].filter(item => item.auth.includes(auth))

  const formatter = (prop) => {
    return (row, col, val, index) => dictFilter(prop, row[prop])
  }

  // 3预归类列表显示“申请预归类日期”，要素补充列表显示“申请要素补充日期”，预归类校对列表显示“提交货代日期”
  const columns = (auth) => [
    { auth: ['list'], prop: 'createTime', label: '申请预归类日期', width: '160', align: 'center' },
    { auth: ['elementsAdded'], prop: 'classifyApplyTime', label: '申请要素补充日期', width: '160', align: 'center' },
    { auth: ['check'], prop: 'dclApproveTime', label: '提交货代日期', width: '160', align: 'center' },
    { prop: 'realSeqNo', label: '业务单据编号', width: '140', align: 'center' },
    {
      // prop: 'chkStatusNm',
      prop: 'chkTypeNm',
      label: '单据状态',
      width: '100',
      align: 'center',
      hidden: _this.auth === 'elementsAdded',
    },
    {
      prop: 'chkStatus',
      label: '要素补充状态',
      width: '100',
      align: 'center',
      hidden: _this.auth === 'list',
      formatter: formatter('chkStatus'),
    },
    { prop: 'proName', label: '项目名称', minWidth: '160', align: 'center', showOverflowTooltip: true },
    { prop: 'gdsMtno', label: '物资编码', width: '140', align: 'center' },
    { prop: 'gdecd', label: '商品编码', width: '100', align: 'center' },
    { prop: 'gdsNm', label: '商品名称', minWidth: '160', align: 'center', showOverflowTooltip: true },
    { prop: 'brandName', label: '品牌', minWidth: '120', align: 'center' },
    { prop: 'gdsSpcfModelDesc', label: '规格型号', minWidth: '160', align: 'center', showOverflowTooltip: true },
    { prop: 'normGdsSpcfModelDesc', label: '规范申报', minWidth: '200', align: 'center', showOverflowTooltip: true },

    { prop: 'technicalName', label: '技术人员', width: '100', align: 'center' },
    { prop: 'approveEtpsName', label: '校对企业', minWidth: '180', align: 'center' },
    /*
    {
      prop: 'reviewrStatus',
      label: '复核状态',
      width: '100',
      align: 'center',
      formatter: formatter('reviewrStatus')
    },
    */
    // { prop: 'approveStatusNm', label: '校对状态', width: '100', align: 'center' },
    { prop: 'approveNote', label: '校对不通过原因', width: '120', align: 'center' },
  ].filter(item => item.auth === undefined || item.auth.includes(auth))

  return {
    columns: columns(_this.auth),
    btnGroupEdit: [
      { key: 'CancelSave', type: 'default', label: '取消' },
      { key: 'Save', label: '保存', type: 'primary', icon: 'el-icon-save', loading: false },
    ],
    extraGroup: extraGroup(_this.auth),
  }
}
export default data
