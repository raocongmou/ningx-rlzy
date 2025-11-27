export default function (_this) {
    const h = _this.$createElement
    const cellDisabled = false
    return {
      columns: [
        {
        //   prop: 'itemType',
          label: '小计',
          minWidth: '60px',
        //   formatter(row, column, cellValue, index) {
        //     return h('el-input',  {
        //       props: { value: cellValue, disabled: !cellDisabled,type:'text',autosize: true },
        //       on: {
        //         input: function (value) { row[column.property] = value },
        //       },
        //     })
        //   }
        }
      ]
    }
  }
  