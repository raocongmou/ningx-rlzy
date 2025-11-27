import { dateFormat } from '@/utils'
export default function () {
  const jsxFn = (tpl) => {
    return tpl.call(this, this.$createElement)
  }
  // const toPercentage = (val) => {
  //   return (Math.round(val * 10000)) / 100 + '%'
  // }
  return {
    form: [],
    tableData: {
      columns: [
        {
          prop: 'cargoName',
          label: '货代名称',
          minWidth: '110px'
        },
        {
          prop: 'approvePer',
          label: '货代操作员',
          minWidth: '110px'
        },
        {
          prop: 'tradeName',
          label: '所属企业',
          minWidth: '110px'
        },
        {
          prop: 'totalQty',
          label: '申报总数量',
          minWidth: '110px'
        },
        {
          prop: 'backQty',
          label: '退单总数量',
          minWidth: '110px',
          formatter (row, col, val, index) {
            return jsxFn(function (h) {
              return (
                <el-button type="text" onClick={ () => this.handleBackQty(row) }>{ val }</el-button>
              )
            })
          }
        },
        {
          prop: 'backRatio',
          label: '退单率',
          minWidth: '110px',
          // formatter (row, col, val, index) {
          //   return toPercentage(val)
          // }
        }
      ]
    },
    tableDataD: {
      columns: [
        {
          prop: 'bill_NO',
          label: '业务单据编号',
          minWidth: '110px'
        },
        {
          prop: 'create_TIME',
          label: '单据日期',
          minWidth: '110px',
          formatter (row, col, val, index) {
            return dateFormat(val, 'yyyy-MM-dd HH:mm:ss')
          }
        },
        {
          prop: 'trade_NAME',
          label: '所属企业',
          minWidth: '110px'
        },
        {
          prop: 'bizop_ETPSNO',
          label: '货代企业代码',
          minWidth: '110px'
        },
        {
          prop: 'cargo_NAME',
          label: '货代名称',
          minWidth: '110px'
        },
        {
          prop: 'reviewr_NAME',
          label: '退单操作员',
          minWidth: '110px'
        },
        {
          prop: 'reviewr_NOTE',
          label: '退单原因',
          minWidth: '110px'
        },
        {
          prop: 'reviewr_TIME',
          label: '退单时间',
          minWidth: '110px',
          formatter (row, col, val, index) {
            return dateFormat(val, 'yyyy-MM-dd HH:mm:ss')
          }
        }
      ]
    }
  }
}
