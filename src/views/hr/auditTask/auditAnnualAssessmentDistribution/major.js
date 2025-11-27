export default function (_this) {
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
              input: function (value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "employeeName",
        label: "姓名",
        minWidth: "100px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "factorAdvance",
        label: "调薪前系数",
        width: "100px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "factor",
        label: "调薪后系数",
        width: "100px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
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
              input: function (value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "yearlyBonus",
        label: "1-12月应发奖金额",
        width: "120px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "bounsPaid",
        label: "1-12月已发奖金额",
        minWidth: "120px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "score",
        label: "年度绩效分",
        minWidth: "100px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "scalePercent",
        label: "年终绩效奖金比例",
        minWidth: "100px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "bonusPay",
        label: "年度应发奖金",
        width: "90px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "bonusRemain",
        label: "年度剩余可发放",
        width: "100px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "yearEndBonus",
        label: "年终奖金",
        minWidth: "60px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "rewardMoney",
        label: "奖励金额",
        minWidth: "100px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "bonus",
        label: "年终可发放奖金",
        minWidth: "100px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "thisIncome",
        label: "当年年收入",
        minWidth: "100px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "lastIncome",
        label: "去年年收入",
        minWidth: "100px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "increaseAmount",
        label: "同比增加金额",
        minWidth: "100px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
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
              input: function (value) {
                row[column.property] = value;
              }
            }
          });
        }
      }
    ]
  };
}

