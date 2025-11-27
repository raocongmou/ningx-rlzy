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
        label: "部门",
        width: "80px",
        // formatter(row, column, cellValue, index) {
        //   return h("el-input", {
        //     props: { value: cellValue, disabled: cellDisabled || _this.infoType === "View" },
        //     on: {
        //       input: function(value) {
        //         row[column.property] = value;
        //       }
        //     }
        //   });
        // }
      },
      {
        prop: "employeeCode",
        label: "员工编码",
        width: "80px",
        // formatter(row, column, cellValue, index) {
        //   return h("el-input", {
        //     props: { value: cellValue, disabled: cellDisabled || _this.infoType === "View" },
        //     on: {
        //       input: function(value) {
        //         row[column.property] = value;
        //       }
        //     }
        //   });
        // }
      },
      {
        prop: "employeeName",
        label: "员工姓名",
        width: "80px",
        // formatter(row, column, cellValue, index) {
        //   return h("el-input", {
        //     props: { value: cellValue, disabled: cellDisabled || _this.infoType === "View" },
        //     on: {
        //       input: function(value) {
        //         row[column.property] = value;
        //       }
        //     }
        //   });
        // }
      },
      {
        prop: "auditors",
        label: "内部客户",
        width: "650px",
        align: "center",
        // formatter(row, column, cellValue, index) {
        //   return h("el-input", {
        //     props: { value: cellValue, disabled: cellDisabled || _this.infoType === "View" },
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
