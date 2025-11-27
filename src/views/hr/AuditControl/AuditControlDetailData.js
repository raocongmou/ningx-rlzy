export default function (_this) {
  const h = _this.$createElement
  const cellDisabled = false
  return {

    columns: [
      { prop: 'actorId',
        label: '节点序号',
        width: '80px',
        formatter (row, column, cellValue, index) {
          return h('el-input', {
            props: { value: cellValue, disabled: cellDisabled },
            on: { input: function (value) { row[column.property] = value }
            }
          })
        }
      },
      { prop: 'actorName',
        label: '节点名称',
        width: '120px',
        formatter (row, column, cellValue, index) {
          return h('el-input', {
            props: { value: cellValue, disabled: cellDisabled },
            on: { input: function (value) { row[column.property] = value }
            }
          })
        }
      },
      { prop: 'status',
        label: '节点类型',
        width: '120px',
        formatter (row, column, cellValue, index) {
          return h('el-select', {
              props: { value: cellValue, disabled: cellDisabled },
              on: {
                input: function (value) { row[column.property] = value },
              },
            },
            [
              Array.apply(null, { length: _this.actorStatusList.length }).map(function (item, index) {
                item = _this.actorStatusList[index]
                return h('el-option', {
                  props: {
                    key: index,
                    label: item.codeValue,
                    value: item.codeId,
                  }
                })
              })
            ])
        }
      },
      { prop: 'applySelect',
        label: '申请审批时流转的结点',
        width: '200px',
        formatter (row, column, cellValue, index) {
          return h('el-input', {
            props: { value: cellValue, disabled: cellDisabled },
            on: { input: function (value) { row[column.property] = value }
            }
          })
        }
      },
      { prop: 'okSelect',
        label: '审批同意时流转的节点',
        width: '',
        formatter (row, column, cellValue, index) {
          return h('el-input', {
            props: { value: cellValue, disabled: cellDisabled },
            on: { input: function (value) { row[column.property] = value }
            }
          })
        }
      },
      { prop: 'cancelSelect',
        label: '审批不同意流转的结点',
        width: '200px',
        formatter (row, column, cellValue, index) {
          return h('el-input', {
            props: { value: cellValue, disabled: cellDisabled },
            on: { input: function (value) { row[column.property] = value }
            }
          })
        }
      },
      { prop: 'ownerType',
        label: '审批者类型',
        width: '100px',
        formatter (row, column, cellValue, index) {
          return h('el-select', {
              props: { value: cellValue, disabled: cellDisabled },
              on: {
                input: function (value) { row[column.property] = value },
              },
            },
            [
              Array.apply(null, { length: _this.userTypeList.length }).map(function (item, index) {
                item = _this.userTypeList[index]
                return h('el-option', {
                  props: {
                    key: index,
                    label: item.codeValue,
                    value: item.codeId,
                  }
                })
              })
            ])
        }
      },
      { prop: 'ownerName',
        label: '审批者',
        width: '100px',
        formatter (row, column, cellValue, index) {
          return h('el-input', {
            props: { value: cellValue, disabled: cellDisabled },
            on: { input: function (value) {
              row[column.property] = value
                _this.changeOwner(row, column, value)
            }
            }
          })
        }
      }
    ]
  }
}
