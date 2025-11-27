export default function (_this) {
  const h = _this.$createElement;
  let cellDisabled = false;
  if (_this.optype === "View") {
    cellDisabled = true;
  }
  return {
    // itemName 项目名称
    // itemDescription 项目说明
    // kpiPercent kpi占比
    // kpaPercent kpa占比
    // monthAssessmentPercent 月底考核平均分
    // annualAssessmentPercent 年终述职考核
    // evaluate360Percent 360度评价
    // docNo 单据号
    // docTitle 单据题头
    // description 说明
    columns: [
      {
        prop: 'itemName',
        label: '项目名称',
        width: '',
        formatter(row, column, cellValue, index) {
          return h('el-input', {
            props: { value: cellValue, disabled: cellDisabled },
            on: { input: function (value) { row[column.property] = value }
            }
          })
        }
      },
      {
        prop: 'itemDescription',
        label: '项目说明',
        width: '',
        formatter(row, column, cellValue, index) {
          return h('el-input', {
            props: { value: cellValue, disabled: cellDisabled },
            on: { input: function (value) { row[column.property] = value }
            }
          })
        }
      },
      {
        prop: 'kpiPercent',
        label: 'KPI占比',
        width: '',
        formatter(row, column, cellValue, index) {
          return h('el-input', {
            props: { value: cellValue, disabled: cellDisabled },
            on: { input: function (value) { row[column.property] = value }
            }
          })
        }
      },
      {
        prop: 'kpaPercent',
        label: 'KPA占比',
        width: '',
        formatter(row, column, cellValue, index) {
          return h('el-input', {
            props: { value: cellValue, disabled: cellDisabled },
            on: { input: function (value) { row[column.property] = value }
            }
          })
        }
      },
      {
        prop: 'monthAssessmentPercent',
        label: '月底考核平均分',
        width: '',
        formatter(row, column, cellValue, index) {
          return h('el-input', {
            props: { value: cellValue, disabled: cellDisabled },
            on: { input: function (value) { row[column.property] = value }
            }
          })
        }
      },
      {
        prop: 'annualAssessmentPercent',
        label: '年终述职考核',
        width: '',
        formatter(row, column, cellValue, index) {
          return h('el-input', {
            props: { value: cellValue, disabled: cellDisabled },
            on: { input: function (value) { row[column.property] = value }
            }
          })
        }
      },
      {
        prop: 'evaluate360Percent',
        label: '360度评价',
        width: '',
        formatter(row, column, cellValue, index) {
          return h('el-input', {
            props: { value: cellValue, disabled: cellDisabled },
            on: { input: function (value) { row[column.property] = value }
            }
          })
        }
      },
      // {
      //   prop: 'weight',
      //   label: '分值',
      //   width: '',
      //   formatter(row, column, cellValue, index) {
      //     return h('el-input', {
      //       props: { value: cellValue, disabled: cellDisabled },
      //       on: { input: function (value) { row[column.property] = value }
      //       }
      //     })
      //   }
      // },
    ]
  }
}
