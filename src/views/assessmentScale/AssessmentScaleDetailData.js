export default function (_this) {
  const h = _this.$createElement;
  let cellDisabled = false;
  if (_this.optype === "View") {
    cellDisabled = true;
  }
  return {

    columns: [
      {
        prop: 'salaryScaleDescription',
        label: '档次人员比例',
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
        prop: 'scalePercentDescription',
        label: '月度绩效奖金比例',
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
        prop: 'demension1',
        label: '维度1',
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
        prop: 'demension2',
        label: '维度2',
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
        prop: 'demension3',
        label: '维度3',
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
        prop: 'demension4',
        label: '维度4',
        width: '',
        formatter(row, column, cellValue, index) {
          return h('el-input', {
            props: { value: cellValue, disabled: cellDisabled },
            on: { input: function (value) { row[column.property] = value }
            }
          })
        }
      },
    ]
  }
}
