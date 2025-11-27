// import { getDictionary } from '@/api/redis'
export default function (_this, entType) {
  const jsxFn = (tpl) => {
    return tpl.call(_this, _this.$createElement)
  }

  const tableOne = {
    form: [
      {
        name: 'dclTime', // 字段名1
        label: '申报日期',
        type: 'daterange', // 字段类型 [text, select, radio, hidden]
        value: '',
        groupName: ['dclTimeStart', 'dclTimeEnd'],
      },
      {
        name: 'agentCode',
        label: '申报单位代码',
        type: 'text',
        value: '',
      },
      {
        type: 'select',
        name: 'ieflag',
        label: '进出口标识',
        value: '',
        valueList: [
          { id: '', text: '' },
          { id: 'I', text: '进口' },
          { id: 'E', text: '出口' },
        ],
      },
    ],
    tableData: {
      columns: [
        {
          'prop': 'agentCode',
          'label': '申报单位代码',
          'minWidth': '110',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'agentName',
          'label': '申报单位名称',
          'minWidth': '150',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'ieflag',
          'label': '进出口标识',
          'minWidth': '80',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'declareQty',
          'label': '申报票数',
          'minWidth': '60',
          'showOverflowTooltip': true,
          formatter (row, col, val, index) {
            return jsxFn(function (h) {
              return (
                <el-button type="text" onClick={this.handledeClareQty}>{val}</el-button>
              )
            })
          }
        },
        {
          'prop': 'delQty',
          'label': '删单票数',
          'minWidth': '60',
          'showOverflowTooltip': true,
          formatter (row, col, val, index) {
            return jsxFn(function (h) {
              return (
                <el-button type="text" onClick={this.handledeClareQty}>{val}</el-button>
              )
            })
          }
        },
        {
          'prop': 'delSingleRate',
          'label': '删单率（%）',
          'minWidth': '90',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'amendQty',
          'label': '改单票数',
          'minWidth': '60',
          'showOverflowTooltip': true,
          formatter (row, col, val, index) {
            return jsxFn(function (h) {
              return (
                <el-button type="text" onClick={this.handledeClareQty}>{val}</el-button>
              )
            })
          }
        },
        {
          'prop': 'amendmentRate',
          'label': '改单率（%）',
          'minWidth': '90',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'chargebackQty',
          'label': '退单票数',
          'minWidth': '60',
          'showOverflowTooltip': true,
          formatter (row, col, val, index) {
            return jsxFn(function (h) {
              return (
                <el-button type="text" onClick={this.handledeClareQty}>{val}</el-button>
              )
            })
          }
        },
        {
          'prop': 'chargebackRate',
          'label': '退单率（%）',
          'minWidth': '90',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'verificationQty',
          'label': '查单票数',
          'minWidth': '60',
          'showOverflowTooltip': true,
          formatter (row, col, val, index) {
            return jsxFn(function (h) {
              return (
                <el-button type="text" onClick={this.handledeClareQty}>{val}</el-button>
              )
            })
          }
        },
        {
          'prop': 'verificationRate',
          'label': '查单率（%）',
          'minWidth': '90',
          'showOverflowTooltip': true,
        },
      ],
    },
  }

  const tableTwo = {
    form: [
      {
        name: 'dclTime', // 字段名
        label: '申报日期',
        type: 'daterange', // 字段类型 [text, select, radio, hidden]
        value: '',
        groupName: ['dclTimeStart', 'dclTimeEnd'],
      },
      {
        name: 'tradeCode',
        label: '境内收发货人代码',
        type: 'text',
        value: '',
      },
      {
        type: 'select',
        name: 'ieflag',
        label: '进出口标识',
        value: '',
        valueList: [
          { id: '', text: '' },
          { id: 'I', text: '进口' },
          { id: 'E', text: '出口' },
        ],
      },
    ],
    tableData: {
      columns: [
        {
          'prop': 'tradeCode',
          'label': '境内收发货人代码',
          'minWidth': '110',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'tradeName',
          'label': '境内收发货人名称',
          'minWidth': '150',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'ieflag',
          'label': '进出口标识',
          'minWidth': '80',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'declareQty',
          'label': '申报票数',
          'minWidth': '60',
          'showOverflowTooltip': true,
          formatter (row, col, val, index) {
            return jsxFn(function (h) {
              return (
                <el-button type="text" onClick={this.handledeClareQty}>{val}</el-button>
              )
            })
          }
        },
        {
          'prop': 'delQty',
          'label': '删单票数',
          'minWidth': '60',
          'showOverflowTooltip': true,
          formatter (row, col, val, index) {
            return jsxFn(function (h) {
              return (
                <el-button type="text" onClick={this.handledeClareQty}>{val}</el-button>
              )
            })
          }
        },
        {
          'prop': 'delSingleRate',
          'label': '删单率（%）',
          'minWidth': '90',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'amendQty',
          'label': '改单票数',
          'minWidth': '60',
          'showOverflowTooltip': true,
          formatter (row, col, val, index) {
            return jsxFn(function (h) {
              return (
                <el-button type="text" onClick={this.handledeClareQty}>{val}</el-button>
              )
            })
          }
        },
        {
          'prop': 'amendmentRate',
          'label': '改单率（%）',
          'minWidth': '90',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'chargebackQty',
          'label': '退单票数',
          'minWidth': '60',
          'showOverflowTooltip': true,
          formatter (row, col, val, index) {
            return jsxFn(function (h) {
              return (
                <el-button type="text" onClick={this.handledeClareQty}>{val}</el-button>
              )
            })
          }
        },
        {
          'prop': 'chargebackRate',
          'label': '退单率（%）',
          'minWidth': '90',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'verificationQty',
          'label': '查单票数',
          'minWidth': '60',
          'showOverflowTooltip': true,
          formatter (row, col, val, index) {
            return jsxFn(function (h) {
              return (
                <el-button type="text" onClick={this.handledeClareQty}>{val}</el-button>
              )
            })
          }
        },
        {
          'prop': 'verificationRate',
          'label': '查单率（%）',
          'minWidth': '90',
          'showOverflowTooltip': true,
        },
      ],
    },
  }
  return entType === '2' ? tableTwo : tableOne
}
