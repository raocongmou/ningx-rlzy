export default function (_this) {
  const h = _this.$createElement
  const fNum = function (v, isF = 0) {
    return h('span', +isF === 1 ? { 'style': 'color: red' } : {}, v)
  }

  return {
    form: [
      {
        name: 'bondInvtNo', // 字段名
        label: '清单编号',
        type: 'text', // 字段类型 [text, select, radio, hidden]
        value: '',
        // 表单验证规则
      },
      {
        name: 'entryNo',
        label: '报关单编号',
        type: 'text',
        value: '',
      },
      {
        name: 'supvModecd',
        label: '监管方式',
        type: 'text',
        value: '',
      },
      {
        name: 'isDifference',
        label: '是否只显示差异', // 0-显示所有 1-只显示差异
        type: 'select',
        value: 0,
        valueList: [
          {
            label: '显示所有',
            value: 0
          },
          {
            label: '只显示差异',
            value: 1
          },
        ]
      }
    ],
    tableData: {
      columns: [
        {
          label: '序号',
          type: 'index',
          width: '48',
          align: 'center',
        },
        {
          prop: 'bondInvtNo',
          label: '清单编号',
          width: '160'
        },
        {
          prop: 'entryNo',
          label: '报关单编号',
          width: '120'
        },
        {
          prop: 'supvModecd',
          label: '监管方式',
          width: '120',
        },
        {
          prop: 'sumDclQty',
          label: '申报数量',
          align: 'center',
          formatter (row, column, cellValue, index) {
            return fNum(cellValue, row.isDclQty)
          }
        },
        {
          prop: 'sumLawfQty',
          label: '法定数量',
          align: 'center',
          formatter (row, column, cellValue, index) {
            return fNum(cellValue, row.isLawfQty)
          }
        },
        {
          prop: 'sumSecdLawfQty',
          label: '第二数量',
          align: 'center',
          formatter (row, column, cellValue, index) {
            return fNum(cellValue, row.isSecdLawfQty)
          }
        },
        {
          prop: 'sumDclTotalAmt',
          label: '总价',
          align: 'center',
          formatter (row, column, cellValue, index) {
            return fNum(cellValue, row.isDclTotalAmt)
          }
        },
        {
          prop: 'dclCurrcd',
          label: '币制',
          align: 'center',
        },
        {
          prop: 'natcd',
          label: '原产国（目的国）',
          align: 'center',
          width: '160'
        }
      ]
    },
    tableData2: {
      spanMethod ({ row, column, rowIndex, columnIndex }) {
        if (columnIndex > 10) {
          return [row.$rowspan, row.$colspan]
        }
      },
      columns: [
        {
          label: '序号',
          type: 'index',
          width: '48',
          align: 'center',
        },
        {
          prop: 'gdsSeqNo',
          label: '清单商品序号',
          width: '120'
        },
        {
          prop: 'gdecd',
          label: '商品编码',
          width: '120'
        },
        {
          prop: 'gdsNm',
          label: '商品名称',
          width: '120'
        },
        {
          prop: 'supvModecd',
          label: '监管方式',
          width: '120'
        },
        {
          prop: 'dclQty',
          label: '申报数量',
          width: '120',
          formatter (row, column, cellValue, index) {
            return fNum(cellValue, row.isDclQty)
          }
        },
        {
          prop: 'lawfQty',
          label: '法定数量',
          width: '120',
          formatter (row, column, cellValue, index) {
            return fNum(cellValue, row.isLawfQty)
          }
        },
        {
          prop: 'secdLawfQty',
          label: '第二数量',
          width: '120',
          formatter (row, column, cellValue, index) {
            return fNum(cellValue, row.isSecdLawfQty)
          }
        },
        {
          prop: 'dclTotalAmt',
          label: '总价',
          width: '120',
          formatter (row, column, cellValue, index) {
            return fNum(cellValue, row.isDclTotalAmt)
          }
        },
        {
          prop: 'dclCurrcd',
          label: '币制',
          width: '120'
        },
        {
          prop: 'natcd',
          label: '原产国（目的国） ',
          width: '120'
        },
        {
          prop: 'gNo',
          label: '报关单商品序号',
          width: '120',
        },
        {
          prop: 'gQty',
          label: '申报数量',
          width: '120'
        },
        {
          prop: 'firstQty',
          label: '法定数量',
          width: '120'
        },
        {
          prop: 'secondQty',
          label: '第二数量',
          width: '120'
        },
        {
          prop: 'declTotal',
          label: '总价',
          width: '120'
        },
        {
          prop: 'tradeCurr',
          label: '币制',
          width: '120'
        },
        {
          prop: 'originCountry',
          label: '原产国（目的国）',
          width: '120'
        }
      ]
    }
  }
}
