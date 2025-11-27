export default function(_this) {
  const h = _this.$createElement;
  let cellDisabled = false;
  if (_this.optype === "View") {
    cellDisabled = true;
  }
  return {
    columns: [
      {
        type: "index",
        label: "序号",
        minWidth: "60px"
      },
      // {
      //   prop: "year1",
      //   label: "年份",
      //   minWidth: "80px",
      //   formatter(row, column, cellValue) {
      //     return h("el-input", {
      //       props: { value: cellValue, disabled: true }
      //     });
      //   }
      // },
      {
        prop: "workDate",
        label: "日期",
        minWidth: "120px",
        formatter(row, column, cellValue) {
          return h("el-input", {
            props: { value: cellValue, disabled: true }
          });
        }
      },
      {
        prop: "weekDay",
        label: "星期",
        minWidth: "120px",
        formatter(row, column, cellValue) {
          return h("el-input", {
            props: { value: cellValue, disabled: true }
          });
        }
      },
      {
        prop: "isWork",
        label: "是否上班",
        minWidth: "80px",
        formatter(row, column, cellValue, index) {
          return h(
            "el-select",
            {
              props: { value: cellValue, disabled: cellDisabled },
              on: {
                input: function(value) {
                  row[column.property] = value;
                }
              }
            },
            [
              Array.apply(null, {
                length: _this.isWorkList.length
              }).map(function(item, index) {
                item = _this.isWorkList[index];
                return h("el-option", {
                  props: {
                    key: item.value,
                    label: item.label,
                    value: item.value
                  }
                });
              })
            ]
          );
        }
      },
      {
        prop: "remark",
        label: "备注",
        minWidth: "150px",
        formatter(row, column, cellValue) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function(value) {
                row[column.property] = value;
              }
            }
          });
        }
      }
    ]
  };
}
