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
        minWidth: "60px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function(value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "employeeName",
        label: "姓名",
        minWidth: "60px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function(value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "yearlySalary",
        label: "2020年执行年薪",
        minWidth: "90px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function(value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "salaryPaid",
        label: "1-12月已发工资额",
        minWidth: "120px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function(value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "salaryUnpaid",
        label: "年终年薪发放额",
        minWidth: "100px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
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
        minWidth: "300px",
        formatter(row, column, cellValue, index) {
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
