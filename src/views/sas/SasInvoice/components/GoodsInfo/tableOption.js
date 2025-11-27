import localDataSource from '@/views/sas/SasInvoice/localDataSource'
import { idToTextFormatter, idToText } from '@/utils/dataSourceFn'
import { dataSourceRef } from '@/api/redis'

export default function () {
  // const h = this.$createElement
  const disabled = ({ currentRow }) => {
    return this.readonly || !currentRow
  }

  const dataSourceFormatter = (tableName) => {
    const dataSource = dataSourceRef(tableName)
    return (row, col, val) => {
      return idToText(dataSource[tableName], val)
    }
  }

  return {
    btnGroupEdit: [
      { key: 'CancelSave', type: 'default', label: '取消' },
      { key: 'Save', label: '保存', type: 'primary', icon: 'el-icon-save' },
    ],
    btnGroup: [
      { key: 'Edit', label: '修改', type: 'primary', icon: 'el-icon-edit', disabled },
      { key: 'SetCurrRate', label: '汇率设置', type: 'primary', icon: 'el-icon-edit' },
      { key: 'Export', label: '导出', type: 'primary', icon: 'el-icon-download', loading: false },
    ],
    columns: [
      { minWidth: '72', prop: 'itemNo', label: '序号' },
      { minWidth: '160', prop: 'gname', label: '商品名称', showOverflowTooltip: true },
      { minWidth: '200', prop: 'gmodel', label: '规格型号', showOverflowTooltip: true },
      { minWidth: '96', prop: 'decUnit', label: '计量单位', formatter: dataSourceFormatter('codCusUnit') },
      { minWidth: '96', prop: 'decQty', label: '数量' },
      { minWidth: '96', prop: 'decPrice', label: '单价' },
      { minWidth: '96', prop: 'decAmt', label: '总金额' },
      { minWidth: '96', prop: 'decCurr', label: '币制', formatter: idToTextFormatter(localDataSource.decCurr) },
      { minWidth: '110', prop: 'priceCny', label: '单价（CNY）' },
      { minWidth: '110', prop: 'amtCnyl', label: '总金额（CNY）' },
      { minWidth: '96', prop: 'currRate', label: '汇率' },
    ],
  }
}
