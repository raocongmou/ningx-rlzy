import { moneyFormat,rMoneyFormat } from "@/utils";
export default function (_this) {
  const h = _this.$createElement;
  let cellDisabled = false;
  if (_this.optype === "View") {
    cellDisabled = true;
  }
  return {

    columns: [
      { prop: 'employeeCode',
        label: '序号',
        width: '100px',
        formatter (row, column, cellValue, index) {
          return h('el-input', {
            props: { value: cellValue, disabled: cellDisabled },
            on: { input: function (value) { row[column.property] = value }
            }
          })
        }
      },
      { prop: 'employeeName',
        label: '姓名',
        width: '100px',
        formatter (row, column, cellValue, index) {
          return h('el-input', {
            props: { value: cellValue, disabled: cellDisabled },
            on: { input: function (value) { row[column.property] = value }
            }
          })
        }
      },
      { prop: 'profit',
        label: '累计利润额',
        width: '130px',
        formatter (row, column, cellValue, index) {
          return h('el-input', {
            props: { value: cellValue, disabled: cellDisabled },
            // props: { value: Number(cellValue.replace(/,/g, "")), disabled: cellDisabled },
            on: { 
              input: function (e) { 
                row[column.property] = e
              },
              blur: function (e) {
                row[column.property] = moneyFormat(e.target.value)
              },
              focus: function (e) {
                row[column.property] = Number(e.target.value.replace(/,/g, ""))
              }
            },
          })
        }
      },
      { prop: 'bonus',
        label: '可提奖金',
        width: '130px',
        formatter (row, column, cellValue, index) {
          return h('el-input', {
            props: { value: cellValue, disabled: cellDisabled },
            on: { 
              input: function (e) { 
                row[column.property] = e
              },
              blur: function (e) {
                row[column.property] = moneyFormat(e.target.value)
              },
              focus: function (e) {
                row[column.property] = Number(e.target.value.replace(/,/g, ""))
              },
            },
          })
        }
      },
      { prop: 'bonusAssigned',
        label: '已提奖金',
        width: '130px',
        formatter (row, column, cellValue, index) {
          return h('el-input', {
            props: { 
              value: cellValue, 
              disabled: cellDisabled,
            },
            on: { 
              input: function (e) { 
                row[column.property] = e
              },
              blur: function (e) {
                row[column.property] = moneyFormat(e.target.value)
              },
              focus: function (e) {
                row[column.property] = Number(e.target.value.replace(/,/g, ""))
              },
            },
          })
        }
      },
      { prop: 'thisBonus',
        label: '可预发奖金',
        width: '130px',
        formatter (row, column, cellValue, index) {
          return h('el-input', {
            props: { value: cellValue, disabled: cellDisabled },
            on: { 
              input: function (e) { 
                row[column.property] = e
              },
              blur: function (e) {
                row[column.property] = moneyFormat(e.target.value)
              },
              focus: function (e) {
                row[column.property] = Number(e.target.value.replace(/,/g, ""))
              },
            },
          })
        }
      },
      { prop: 'bonusAdvance',
        label: '部门分配',
        width: '130px',
        formatter (row, column, cellValue, index) {
          return h('el-input', {
            props: { value: cellValue, disabled: cellDisabled },
            on: { 
              input: function (e) { 
                row[column.property] = e
              },
              blur: function (e) {
                row[column.property] = moneyFormat(e.target.value)
              },
              focus: function (e) {
                row[column.property] = Number(e.target.value.replace(/,/g, ""))
              },
            },
          })
        }
      },
      // {prop:'realBonus',
      //   label:'本次实际分配',
      //   width:'120px',
      //   formatter(row,column,cellValue,index){
      //     return h('el-input',{
      //       props:{value:moneyFormat(cellValue),disabled:cellDisabled},
      //       on:{input:function(value){row[column.property]=value}
      //       }
      //     })
      //   }
      // },
      {prop:'remark',
        label:'备注',
        width:'',
        formatter(row,column,cellValue,index){
          return h('el-input',{
            props:{value:cellValue,disabled:cellDisabled},
            on:{input:function(value){row[column.property]=value}
            }
          })
        }
      }
    ]
  }
}
