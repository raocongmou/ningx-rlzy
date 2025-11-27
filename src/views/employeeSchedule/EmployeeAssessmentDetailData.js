export default function(_this) {
  const h = _this.$createElement;
  let cellDisabled = false;
  if (_this.optype === "View" || _this.optype === "Audit") {
    cellDisabled = true;
  }
  return {
    columns: [
      {
        type: "selection",
        width: "40px",
        align: "center"
      },
      {
        prop: "serialNo",
        label: "序号",
        width: "60px",
        formatter(row, column, cellValue, index) {
          _this.infoForm.lastItems[index].index = index;
          return h("el-input", {
            props: {
              value: cellValue,
              disabled: true,
              type: "textarea",
              autosize: true
            },
            on: {
              input: function(value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "scheduleName",
        label: "工作任务项",
        width: "300px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: {
              value: cellValue,
              disabled: cellDisabled,
              type: "textarea",
              autosize: true
            },
            on: {
              input: function(value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "content",
        label: "完成情况",
        width: "300px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            class: "text-align-right",
            props: {
              value: cellValue,
              disabled: cellDisabled,
              type: "textarea",
              autosize: true
            },
            on: {
              input: function(value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "incompleteReason",
        label: "未完成原因",
        width: "300px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: {
              value: cellValue,
              disabled: cellDisabled,
              type: "textarea",
              autosize: true
            },
            on: {
              input: function(value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "remark",
        label: "备注",
        width: "360px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: {
              value: cellValue,
              disabled: cellDisabled,
              type: "textarea",
              autosize: true
            },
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
