// export default function (_this) {
//   const h = _this.$createElement;
  
  
//   let cellDisabled = false;
//   let contentDisabled = false;
//   if(_this.infoFormProps.contentConfirmFlag === "O") {
//     contentDisabled = true;
//   }
//   if (_this.optype === "View") {
//     cellDisabled = true;
//   }

//   let loginName = _this.$store.getters.userInfo.userId;
//   let createBy = _this.infoFormProps.createBy;
//   let employeeId_id = _this.infoFormProps.employeeId;
  
//   let auditStatus = _this.infoFormProps.auditStatus;
//   let contentConfirm = _this.infoFormProps.contentConfirmFlag;
//   return {
//     columns: [
//       {
//         prop: "itemType",
//         label: "项目类型",
//         minWidth: "60px",
//         hidden: true,
//         formatter(row, column, cellValue, index) {
//           return h("el-input", {
//             props: {
//               value: cellValue,
//               disabled: true,
//               type: "textarea",
//               autosize: true
//             },
//             on: {
//               input: function (value) {
//                 row[column.property] = value;
//               }
//             }
//           });
//         }
//       },
//       {
//         prop: "itemName",
//         label: "项目名称",
//         minWidth: "150px",
//         hidden: true,
//         formatter(row, column, cellValue, index) {
//           return h("el-input", {
//             props: {
//               value: cellValue,
//               // disabled: _this.optype === 'Audit' || _this.optype !== "Add" || (loginName === createBy && contentConfirm === "Y") ? !cellDisabled : cellDisabled,
//               disabled: _this.optype === 'Audit' ? true : 
//                         _this.optype === 'Add' ? false : 
//                         loginName === employeeId_id && contentConfirm === "Y" ? true :
//                         cellDisabled,
//               disabled:contentDisabled,
//               type: "textarea",
//               autosize: true
//             },
//             on: {
//               input: function (value) {
//                 row[column.property] = value;
//               }
//             }
//           });
//         }
//       },
//       {
//         prop: "assessmentMode",
//         label: "计算方式",
//         minWidth: "120px",
//         hidden: true,
//         formatter(row, column, cellValue, index) {
//           return h("el-input", {
//             props: {
//               value: cellValue,
//               // disabled: _this.optype === 'Audit' || _this.optype !== "Add" || (loginName === createBy && contentConfirm === "Y") ? !cellDisabled : cellDisabled,
//               disabled: _this.optype === 'Audit' ? true : 
//                         _this.optype === 'Add' ? false : 
//                         loginName === employeeId_id && contentConfirm === "Y" ? true :
//                         cellDisabled,
//               disabled:contentDisabled,
//               type: "textarea",
//               autosize: true
//             },
//             on: {
//               input: function (value) {
//                 row[column.property] = value;
//               }
//             }
//           });
//         }
//       },
//       {
//         prop: "description",
//         label: "项目界定",
//         minWidth: "120px",
//         hidden: true,
//         formatter(row, column, cellValue, index) {
//           return h("el-input", {
//             props: {
//               value: cellValue,
//               // disabled: _this.optype === 'Audit' || _this.optype !== "Add" || (loginName === createBy && contentConfirm === "Y") ? !cellDisabled : cellDisabled,
//               disabled: _this.optype === 'Audit' ? true : 
//                         _this.optype === 'Add' ? false : 
//                         loginName === employeeId_id && contentConfirm === "Y" ? true :
//                         cellDisabled,
//               disabled:contentDisabled,
//               type: "textarea",
//               autosize: true
//             },
//             on: {
//               input: function (value) {
//                 row[column.property] = value;
//               }
//             }
//           });
//         }
//       },
//       {
//         prop: "content",
//         label: "考核标准",
//         minWidth: "310px",
//         hidden: true,
//         formatter(row, column, cellValue, index) {
//           return h("el-input", {
//             props: {
//               value: cellValue,
//               // disabled: _this.optype === 'Audit' && _this.optype !== "Add" || (loginName === createBy && contentConfirm === "Y") ? !cellDisabled : cellDisabled,
//               disabled: _this.optype === 'Audit' ? true : 
//                         _this.optype === 'Add' ? false : 
//                         loginName === employeeId_id && contentConfirm === "Y" ?  true:
//                         cellDisabled,
//               disabled:contentDisabled,
//               type: "textarea",
//               autosize: true
//             },
//             on: {
//               input: function (value) {
//                 row[column.property] = value;
//               }
//             }
//           });
//         }
//       },
//       {
//         prop: "weight",
//         label: "分值建议",
//         minWidth: "60px",
//         hidden: true,
//         formatter(row, column, cellValue, index) {
//           return h("el-input", {
//             props: {
//               value: cellValue,
//               // disabled: _this.optype === 'Add' || (_this.optype !== 'View' && loginName === createBy && contentConfirm === "Y" && (auditStatus === "D" || auditStatus === "D1" ||auditStatus === "N")) ? false : true,
//               disabled: _this.optype === "Add" ? false :
//                         _this.optype === "Update" && loginName === createBy && contentConfirm === "Y"
//                         && (auditStatus === "D" || auditStatus === "D1" || auditStatus === "N") ? false 
//                         : true,
//               disabled:contentDisabled,
//               type: "textarea",
//               autosize: true
//             },
//             on: {
//               input: function (value) {
//                 row[column.property] = value;
//               }
//             }
//           });
//         }
//       },
//       {
//         prop: "score",
//         label: "得分",
//         minWidth: "60px",
//         hidden: true,
//         // 内容确认=确认 员工id等于登陆人id 且审批状态=确认时
//         hidden: (loginName === employeeId_id && contentConfirm === "Y" && auditStatus === "Y") || loginName !== employeeId_id,
//         formatter(row, column, cellValue, index) {
//           return h("el-input", {
//             props: {
//               value: cellValue,
//               // disabled: _this.optype === 'Add' || (_this.optype !== 'View' && loginName === createBy && contentConfirm === "Y" && (auditStatus === "D" || auditStatus === "D1" ||auditStatus === "N")) ? false : true,
//               disabled: _this.optype === "Add" ? false :
//                         _this.optype === "Update" && loginName === createBy && contentConfirm === "Y"
//                         && (auditStatus === "D" || auditStatus === "D1" || auditStatus === "N") ? false 
//                         : true,
//               disabled:contentDisabled,
//               type: "textarea",
//               autosize: true,
//             },
//             on: {
//               input: function (value) {
//                 row[column.property] = value;
//                 _this.computeScore();
//               },
//             }
//           });
//         }
//       },
//       {
//         prop: "dataSource",
//         label: "数据来源",
//         minWidth: "100px",
//         hidden: true,
//         formatter(row, column, cellValue, index) {
//           return h("el-input", {
//             props: {
//               value: cellValue,
//               // disabled: _this.optype === 'Audit' || _this.optype !== "Add" || (loginName === createBy && contentConfirm === "Y") ? !cellDisabled : cellDisabled,
//               disabled: _this.optype === 'Audit' ? true : 
//                         _this.optype === 'Add' ? false : 
//                         loginName === employeeId_id && contentConfirm === "Y" ? true :
//                         cellDisabled,
//               disabled:contentDisabled,
//               type: "textarea",
//               autosize: true
//             },
//             on: {
//               input: function (value) {
//                 row[column.property] = value;
//               }
//             }
//           });
//         }
//       }
//     ]
//   };
// }


export default function (_this) {
  const h = _this.$createElement;
  
  
  // let cellDisabled = false;
  // if (_this.optype === "View") {
  //   cellDisabled = true;
  // }

  let loginName = _this.$store.getters.userInfo.userId;
  let createBy = _this.infoFormProps.createBy;
  let employeeId_id = _this.infoFormProps.employeeId;
  
  let auditStatus = _this.infoFormProps.auditStatus;
  let contentConfirm = _this.infoFormProps.contentConfirmFlag;
  return {
    columns: [
      {
        type: "index",
        label: "行号",
        minWidth: "60px",
        hidden: true,
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: {
              value: cellValue,
              disabled: true,
              type: "textarea",
              autosize: true
            },
            on: {
              input: function (value) {
                row[column.property] = value; 
              }
            }
          });
        }
      },
      {
        prop: "itemType",
        label: "项目类型",
        minWidth: "60px",
        hidden: true,
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: {
              value: cellValue,
              disabled: true,
              type: "textarea",
              autosize: true
            },
            on: {
              input: function (value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "itemName",
        label: "项目名称",
        minWidth: "150px",
        hidden: true,
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: {
              value: cellValue,
              disabled: _this.optype === 'Audit' ? true : 
                        _this.optype === 'View' ? true :
                        _this.optype === 'Add' ? false :
                        _this.optype === 'Copy' ? false :
                        loginName === createBy && contentConfirm === "O" 
                          && (auditStatus !== "Y" || auditStatus !== "Y2" || auditStatus !== "YS") ? true :
                        contentConfirm === "O" ? true :
                        _this.optype === "Update" && employeeId_id === loginName ? true :
                        loginName === employeeId_id && contentConfirm === "Y" ? true :
                        false,
              type: "textarea",
              autosize: true
            },
            on: {
              input: function (value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "assessmentMode",
        label: "计算方式",
        minWidth: "120px",
        hidden: true,
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: {
              value: cellValue,
              disabled: _this.optype === 'Audit' ? true : 
                        _this.optype === 'View' ? true :
                        _this.optype === 'Add' ? false :
                        _this.optype === 'Copy' ? false :
                        loginName === createBy && contentConfirm === "O" 
                          && (auditStatus !== "Y" || auditStatus !== "Y2"  || auditStatus !== "YS") ? true :
                        _this.optype === "Update" && employeeId_id === loginName ? true :
                        contentConfirm === "O" ? true : 
                        loginName === employeeId_id && contentConfirm === "Y" ? true :
                        false,
              type: "textarea",
              autosize: true
            },
            on: {
              input: function (value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "description",
        label: "项目界定",
        minWidth: "150px",
        hidden: true,
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: {
              value: cellValue,
              disabled: _this.optype === 'Audit' ? true : 
                        _this.optype === 'View' ? true :
                        _this.optype === 'Add' ? false :
                        _this.optype === 'Copy' ? false :
                        loginName === createBy && contentConfirm === "O" 
                          && (auditStatus !== "Y" || auditStatus !== "Y2" || auditStatus !== "YS") ? true :
                        _this.optype === "Update" && employeeId_id === loginName ? true :
                        contentConfirm === "O" ? true : 
                        loginName === employeeId_id && contentConfirm === "Y" ? true :
                        false,
              type: "textarea",
              autosize: true
            },
            on: {
              input: function (value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "content",
        label: "考核标准",
        minWidth: "310px",
        hidden: true,
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: {
              value: cellValue,
              disabled: _this.optype === 'Audit' ? true : 
                        _this.optype === 'View' ? true :
                        _this.optype === 'Add' ? false :
                        _this.optype === 'Copy' ? false :
                        loginName === createBy && contentConfirm === "O" 
                          && (auditStatus !== "Y" || auditStatus !== "Y2" || auditStatus !== "YS") ? true :
                        _this.optype === "Update" && employeeId_id === loginName ? true :
                        contentConfirm === "O" && _this.optype !== 'View'  ? true :
                        loginName === employeeId_id && contentConfirm === "Y" ?  true:
                        false,
              type: "textarea",
              autosize: true
            },
            on: {
              input: function (value) {
                row[column.property] = value;
              }
            }
          });
        }
      },
      {
        prop: "weight",
        label: "分值建议",
        minWidth: "60px",
        hidden: true,
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: {
              value: cellValue,
              // disabled: _this.optype === 'Add' || (_this.optype !== 'View' && loginName === createBy && contentConfirm === "Y" && (auditStatus === "D" || auditStatus === "D1" ||auditStatus === "N")) ? false : true,
              disabled: _this.optype === "Add" ? false :
                        _this.optype === 'Copy' ? false :
                        _this.optype === "Update" && employeeId_id === loginName ? true :
                        loginName === createBy && contentConfirm === "O" 
                          && (auditStatus !== "Y" || auditStatus !== "Y2" || auditStatus !== "YS") ? true :
                        (contentConfirm !== "O" || contentConfirm !== "Y") && _this.optype !== 'View' ? false :
                        _this.optype === "Update" && loginName === createBy && contentConfirm === "Y"
                        && (auditStatus === "D" || auditStatus === "D1" || auditStatus === "N") ? false 
                        : true,
              type: "textarea",
              autosize: true
            },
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
        label: "得分",
        minWidth: "60px",
        // 内容确认=确认 员工id等于登陆人id 且审批状态=确认时
        hidden:(_this.optype === "Update" || _this.optype === "View") && ((loginName === employeeId_id && contentConfirm === "Y" && (auditStatus === "Y" || auditStatus === "Y2" || auditStatus === "YS")) || loginName !== employeeId_id) ? true :
        _this.optype === 'Copy' ? true :
        _this.ownerIdParent !== "" ? true :
        _this.optype === "Add" ? true : false,
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: {
              value: cellValue,
              // disabled: _this.optype === "Add" ? false :
              //           _this.optype !== 'View' ? false :
              //           _this.infoFormProps.contentConfirmFlag !== "O" && _this.optype !== 'View' ? false :
              //           _this.optype === "Update" && loginName === createBy && contentConfirm === "Y"
              //           && (auditStatus === "D" || auditStatus === "D1" || auditStatus === "N") ? false 
              //           : true,
              disabled: contentConfirm === "O" || contentConfirm === "N" ? true :
                        loginName === createBy && contentConfirm === "O" 
                          && (auditStatus !== "Y" || auditStatus !== "Y2" || auditStatus !== "YS") ? true :
                        _this.optype === "Update" && employeeId_id === loginName ? true :
                        _this.optype === "Update" && loginName === createBy && contentConfirm === "Y"
                        && (auditStatus === "D" || auditStatus === "D1" || auditStatus === "N") ? false 
                        : true,
              type: "textarea",
              autosize: true,
            },
            on: {
              input: function (value) {
                row[column.property] = value;
                _this.computeScore();
              },
            }
          });
        }
      },
      {
        prop: "dataSource",
        label: "数据来源",
        minWidth: "100px",
        hidden: true,
        formatter(row, column, cellValue, index) {
          return h("el-input", {
            props: {
              value: cellValue,
              disabled: _this.optype === 'Audit' ? true : 
                        _this.optype === 'View' ? true :
                        _this.optype === 'Add' ? false :
                        _this.optype === 'Copy' ? false :
                        loginName === createBy && contentConfirm === "O" 
                          && (auditStatus !== "Y" || auditStatus !== "Y2" || auditStatus !== "YS") ? true :
                        contentConfirm === "O" ? true :
                        _this.optype === "Update" && employeeId_id === loginName ? true :
                        loginName === employeeId_id && contentConfirm === "Y" ? true :
                        false,
              type: "textarea",
              autosize: true
            },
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
