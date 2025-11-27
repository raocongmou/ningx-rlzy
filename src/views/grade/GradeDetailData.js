export default function(_this) {
  const h = _this.$createElement;
  let cellDisabled = false;
  if (_this.optype === "View") {
    cellDisabled = true;
  }
  return {
    columns: [
      {
        prop: "post",
        label: "岗位系列",
        width: "260px",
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
        prop: "grade",
        label: "职级",
        width: "120px",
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
                length: _this.selectData.gradeList.length
              }).map(function(item, index) {
                item = _this.selectData.gradeList[index];
                return h("el-option", {
                  props: {
                    key: item.codeId,
                    label: item.codeValue,
                    value: item.codeId
                  }
                });
              })
            ]
          );
        }
      },
      {
        prop: "salaryLevel",
        label: "薪等",
        width: "120px",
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
                length: _this.selectData.salaryLevelList.length
              }).map(function(item, index) {
                item = _this.selectData.salaryLevelList[index];
                return h("el-option", {
                  props: {
                    key: item.codeId,
                    label: item.codeValue,
                    value: item.codeId
                  }
                });
              })
            ]
          );
        }
      },
      {
        prop: "salaryScale",
        label: "薪档",
        width: "120px",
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
                length: _this.selectData.salaryScaleList.length
              }).map(function(item, index) {
                item = _this.selectData.salaryScaleList[index];
                return h("el-option", {
                  props: {
                    key: index,
                    label: item.codeValue,
                    value: item.codeValue
                  }
                });
              })
            ]
          );
        }
      },
      {
        prop: "salary",
        label: "工资",
        width: "120px",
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
        prop: "scaleDifference",
        label: "档差",
        width: "120px",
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
        label: "系数/年收入",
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
