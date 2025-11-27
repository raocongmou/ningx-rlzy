import { moneyFormat,rMoneyFormat } from "@/utils";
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
        fixed:"left",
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
        fixed:"left",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: true },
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
        prop: "factor",
        label: "调薪后系数",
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
        prop: "salaryPaid",
        label: "1-12月已发工资额",
        minWidth: "120px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
                row[column.property] = value;
              },
              blur: function (e) {
                row[column.property] = moneyFormat(e.target.value)
              },
              focus: function (e) {
                row[column.property] = Number(e.target.value.replace(/,/g, ""))
              }
            }
          });
        }
      },
      {
        prop: "yearlyBonus",
        label: "1-12月应发奖金额",
        minWidth: "120px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
                row[column.property] = value;
              },
              blur: function (e) {
                row[column.property] = moneyFormat(e.target.value)
              },
              focus: function (e) {
                row[column.property] = Number(e.target.value.replace(/,/g, ""))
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
              },
              blur: function (e) {
                row[column.property] = moneyFormat(e.target.value)
              },
              focus: function (e) {
                row[column.property] = Number(e.target.value.replace(/,/g, ""))
              }
            }
          });
        }
      },
      {
        prop: "score",
        label: "年度绩效分",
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
        prop: "scalePercent",
        label: "年终绩效比例(%)",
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
        prop: "bonusPay",
        label: "年度应发奖金",
        minWidth: "120px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
                row[column.property] = value;
              },
              blur: function (e) {
                row[column.property] = moneyFormat(e.target.value)
              },
              focus: function (e) {
                row[column.property] = Number(e.target.value.replace(/,/g, ""))
              }
            }
          });
        }
      },
      {
        prop: "bonusRemain",
        label: "年度剩余可发放",
        minWidth: "120px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
                row[column.property] = value;
              },
              blur: function (e) {
                row[column.property] = moneyFormat(e.target.value)
              },
              focus: function (e) {
                row[column.property] = Number(e.target.value.replace(/,/g, ""))
              }
            }
          });
        }
      },
      {
        prop: "yearEndBonus",
        label: "年终奖金",
        minWidth: "120px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
                row[column.property] = value;
              },
              blur: function (e) {
                row[column.property] = moneyFormat(e.target.value)
              },
              focus: function (e) {
                row[column.property] = Number(e.target.value.replace(/,/g, ""))
              }
            }
          });
        }
      },
      {
        prop: "rewardMoney",
        label: "奖励金额",
        minWidth: "120px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
                row[column.property] = value;
              },
              blur: function (e) {
                row[column.property] = moneyFormat(e.target.value)
              },
              focus: function (e) {
                row[column.property] = Number(e.target.value.replace(/,/g, ""))
              }
            }
          });
        }
      },
      {
        prop: "bonus",
        label: "年终可发放奖金",
        minWidth: "120px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
                row[column.property] = value;
              },
              blur: function (e) {
                row[column.property] = moneyFormat(e.target.value)
              },
              focus: function (e) {
                row[column.property] = Number(e.target.value.replace(/,/g, ""))
              }
            }
          });
        }
      },
      {
        prop: "thisIncome",
        label: "当年年收入",
        minWidth: "120px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
                row[column.property] = value;
              },
              blur: function (e) {
                row[column.property] = moneyFormat(e.target.value)
              },
              focus: function (e) {
                row[column.property] = Number(e.target.value.replace(/,/g, ""))
              }
            }
          });
        }
      },
      {
        prop: "lastIncome",
        label: "去年年收入",
        minWidth: "120px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
                row[column.property] = value;
              },
              blur: function (e) {
                row[column.property] = moneyFormat(e.target.value)
              },
              focus: function (e) {
                row[column.property] = Number(e.target.value.replace(/,/g, ""))
              }
            }
          });
        }
      },
      {
        prop: "increaseAmount",
        label: "同比增加金额",
        minWidth: "120px",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: cellDisabled },
            on: {
              input: function (value) {
                row[column.property] = value;
              },
              blur: function (e) {
                row[column.property] = moneyFormat(e.target.value)
              },
              focus: function (e) {
                row[column.property] = Number(e.target.value.replace(/,/g, ""))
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

