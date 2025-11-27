export default function () {
  // const h = this.$createElement
  const disabled = ({ currentRow }) => {
    return this.readonly || !currentRow
  }

  /**
   * 格式化数字
   * @param {Number} [digits] - 小数位位数
   * @return {function(*, *, *=): string|string}
   */
  const numberFormatter = function (digits = 3) {
    return (row, col, val) => {
      return val ? parseFloat(val).toLocaleString('zh-Hans-CN', {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      }) : '0'
    }
  }

  return {
    btnGroupEdit: [
      { key: 'CancelSave', type: 'default', label: '取消' },
      { key: 'Save', label: '保存', type: 'primary', icon: 'el-icon-save' },
    ],
    btnGroup: [
      { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus', disabled: this.readonly },
      { key: 'Edit', label: '修改', type: 'primary', icon: 'el-icon-edit', disabled },
      { key: 'Delete', label: '删除', type: 'danger', icon: 'el-icon-delete', disabled },
      { key: 'Copy', label: '复制', type: 'primary', disabled },
      { key: 'Import', label: '导入', type: 'primary', disabled: this.readonly },
      { key: 'OrderChoose', label: '订单选取', type: 'primary', disabled: this.readonly },
    ],
    columns: [
      { minWidth: '120', prop: 'gno', label: '商品序号' },
      // { minWidth: '120', prop: 'mbDataNo', label: '订单编号' },
      // { minWidth: '120', prop: 'dataNo', label: '订单编号' },
      { minWidth: '120', prop: 'purOrdNo', label: '订单编号' },
      { minWidth: '120', prop: 'goodsNo', label: '物资编码' },
      { minWidth: '120', prop: 'codeTS', label: '商品编码' },
      { minWidth: '120', prop: 'gname', label: '商品名称' },
      { minWidth: '120', prop: 'gmodel', label: '规格型号' },
      { minWidth: '120', prop: 'gqty', label: '申报数量', formatter: numberFormatter() },
      { minWidth: '120', prop: 'gunit', label: '计量单位' },
      { minWidth: '120', prop: 'tradeTotal', label: '总价', formatter: numberFormatter(5) },
      { minWidth: '120', prop: 'tradeCurrName', label: '币制' },
      { minWidth: '120', prop: 'originCountry', label: '原产国（地区）' },
    ],
  }
}
