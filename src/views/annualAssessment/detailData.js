export default function(_this) {
  const h = _this.$createElement;
  let cellDisabled = false;
  if (_this.optype === "View") {
    cellDisabled = true;
  }
  return {
    columns: [
      // {
      //   type: "index",
      //   label: "序号",
      //   minWidth: "60px",
      // },
      {
        prop: "fileName",
        label: "文件名",
        minWidth: "180px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: true },
            on: {
              input: function(value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      // {
      //   prop: "uploadName",
      //   label: "上传人员",
      //   minWidth: "80px",
      //   formatter(row, column, cellValue, index) {
      //     return h("el-input", {
      //       props: { value: cellValue, disabled: false },
      //       on: {
      //         input: function(value) {
      //           row[column.property] = value;
      //         }
      //       }
      //     });
      //   }
      // },
      {
        prop: "uploadDate",
        label: "上传日期",
        minWidth: "80px",
        align: "center",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: true },
            // props: { value: cellValue, disabled: _this.infoType === "View" && _this.infoType === "Audit" },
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
