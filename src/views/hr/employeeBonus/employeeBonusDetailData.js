import { moneyFormat } from "@/utils";
export default function (_this) {
  const h = _this.$createElement;
  let cellDisabled = false;
  if (_this.optype === "View") {
    cellDisabled = true;
  }
  return {

    columns: [
      { prop: 'employeeCode',
        label: '员工编码',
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
      { prop: 'baseBonus',
        label: '基本奖金',
        width: '120px',
        formatter (row, column, cellValue, index) {
          return h('el-input', {
            props: { value: moneyFormat(cellValue), disabled: cellDisabled },
            on: { input: function (value) { row[column.property] = value }
            }
          })
        }
      },
      { prop: 'baseScale',
        label: '绩效基数',
        width: '120px',
        formatter (row, column, cellValue, index) {
          return h('el-input', {
            props: { value: moneyFormat(cellValue), disabled: cellDisabled },
            on: { input: function (value) { row[column.property] = value }
            }
          })
        }
      },
      {prop:'score',
        label:'分数',
        width:'120px',
        formatter(row,column,cellValue,index){
          return h('el-input',{
            props:{value:cellValue,disabled:cellDisabled},
            on:{input:function(value){row[column.property]=value}
            }
          })
        }
      },
      {prop:'scalePercent',
        label:'绩效比例(%)',
        width:'120px',
        formatter(row,column,cellValue,index){
          return h('el-input',{
            props:{value:cellValue,disabled:cellDisabled},
            on:{input:function(value){row[column.property]=value}
            }
          })
        }
      },
      {prop:'bonus',
        label:'绩效奖金',
        width:'120px',
        formatter(row,column,cellValue,index){
          return h('el-input',{
            props:{value:moneyFormat(cellValue),disabled:cellDisabled},
            on:{input:function(value){row[column.property]=value}
            }
          })
        }
      },
      {prop:'thisBonus',
        label:'应发数',
        width:'120px',
        formatter(row,column,cellValue,index){
          return h('el-input',{
            props:{value:moneyFormat(cellValue),disabled:cellDisabled},
            on:{input:function(value){row[column.property]=value}
            }
          })
        }
      },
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
