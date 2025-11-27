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
      },
      {
        prop: "deptName",
        label: "部门名称",
        width: "80px",
      },
      {
        prop: "employeeName",
        label: "员工姓名",
        width: "80px",
      },
      {
        prop: "totalScore",
        label: "总得分",
        width: "80px",
        align: "center"
      },
      {
        prop: "scoreGroupOperation",
        label: "集团运营分",
        width: "80px",
        align: "center",
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: { value: cellValue, disabled: _this.infoType === "View" && _this.infoType === "Audit" },
            on: {
              input: function(value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "scoreGroupOperationPercent",
        label: "集团运营分占比",
        width: "110px",
        align: "center",
      },
      {
        prop: "scoreMonthAverage",
        label: "月度考核平均分",
        width: "110px",
        align: "center",
      },
      {
        prop: "scoreMonthAveragePercent",
        label: "月度考核平均分占比",
        width: "120px",
        align: "center",
      },
      {
        prop: "scoreAnnualAssessment",
        label: "年终述职",
        width: "80px",
        align: "center",
      },
      {
        prop: "scoreAnnualAssessmentPercent",
        label: "年终述职占比",
        width: "100px",
        align: "center",
      },
      {
        prop: "score360",
        label: "360°评价",
        width: "80px",
        align: "center",
      },
      {
        prop: "score360Percent",
        label: "360°评价占比",
        width: "80px",
        align: "center",
      },
      {
        prop: "adjustScore",
        label: "调整分值",
        width: "80px",
        align: "center",
        formatter(row, column, cellValue, index) { 
          if(_this.parentOwnerId === "") {
            return
          } else {
            return h("el-input", {
              props: { value: cellValue, disabled: cellDisabled },
              on: {
                input: function(value) {
                  row[column.property] = value;
                  _this.changeScore();
                }
              }
            });
          }
        }
        // formatter(row, column, cellValue, index) { 
        //   return h("el-input", {
        //     props: { value: cellValue, disabled: _this.parentOwnerId === "" ? true : false },
        //     on: {
        //       input: function(value) {
        //         row[column.property] = value;
        //       }
        //     }
        //   });
        // }
      }
    ]
  };
}
