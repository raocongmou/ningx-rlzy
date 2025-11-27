import { optionList, idToTextFormatter } from '@/utils/dataSourceFn'
import localDataSource from '@/views/zcOri/localDataSource'

export default function () {
  // const h = this.$createElement
  const disabled = function ({ currentRow }) {
    return !currentRow
  }
  return {
    btnGroup: [
      // { key: 'refresh', label: '刷新', type: 'primary' },
      { key: 'Edit', label: '查阅', type: 'primary', icon: 'el-icon-view', disabled },
      { key: 'Import', label: '导入单一窗口备案', type: 'primary', icon: 'el-icon-upload2' },
    ],
    form: [
      { type: 'text', name: 'certNo', label: '证书号', value: '' },
      {
        type: 'select',
        name: 'certType',
        label: '证书类型',
        value: '',
        valueList: optionList(localDataSource.certType),
      },
      {
        type: 'select',
        name: 'certStatus',
        label: '证书类别',
        value: '',
        valueList: optionList(localDataSource.certStatus),
      },
      { type: 'daterange', name: 'createTime', groupName: ['creatStartDate', 'creatEndDate'], label: '录入日期' },
    ],
    columns: [
      { minWidth: '60', prop: 'gNo', label: '序号' },
      { minWidth: '140', prop: 'certNo', label: '证书号' },
      { minWidth: '140', prop: 'invNo', label: '发票号', showOverflowTooltip: true },
      { minWidth: '90', prop: 'certType', label: '证书类型', formatter: idToTextFormatter(localDataSource.certType) },
      { minWidth: '90', prop: 'certStatus', label: '证书类别', formatter: idToTextFormatter(localDataSource.certStatus) },
      { minWidth: '140', prop: 'transCountryCode', label: '进口国／地区' },
      { minWidth: '200', prop: 'etpsName', label: '企业名称', showOverflowTooltip: true },
      { minWidth: '200', prop: 'consignee', label: '收货人', showOverflowTooltip: true },
      { minWidth: '140', prop: 'creatDate', label: '创建时间' },
      { minWidth: '100', prop: 'dataStatus', label: '单据状态', formatter: idToTextFormatter(localDataSource.dataStatus) },
    ],
  }
}
