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
          _this.infoForm.thisItems[index].index = index;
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
        label: "工作计划",
        width: "480px",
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
        prop: "estimateTime",
        label: "预计完成时候",
        width: "120px",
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
        prop: "coordination",
        label: "需其他部门协调配合项",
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
        prop: "responsiblePerson",
        label: "负责人",
        width: "180px",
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
        width: "180px",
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
