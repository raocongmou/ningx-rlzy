<template>
  <div>
    <div class="bill--box">
      <DetailTableBodyForm
        ref="vcEidtForm"
        :params="params"
        :value="formD"
        :readonly="isView"
      />
    </div>
    <el-divider></el-divider>
    <table-card
      ref="tableCard"
      v-loading="loading"
      class="x-table-card--inside"
      border
      stripe
      showSelection
      no-auto-load
      size="small"
      :extraBtns="isView ? [] : btnGroup"
      :extraParam="{ seqNo: params.seqNo }"
      :paginationParam="paginationParam"
      :columns="oriData.tableData.columns"
      @currentChange="handleRowClick"
      @currentChangeBefore="handleChangeBefore"
      @extraBtnAction="handleToolBtnClick"
      @load="handleLoad"
      btnGroup="refresh"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :getList="fetchData">
    </table-card>
  </div>
</template>

<script>
import * as api from '@/api/sas/sasAeoStockDetail'
import TableCard from '@/components/TableCard'
import DetailTableBodyForm from './DetailTableBodyForm'
import oriData from './data.js'

export default {
  components: {
    TableCard,
    DetailTableBodyForm
  },
  props: {
    isView: Boolean,
    params: {
      type: Object,
      default: () => ({
        seqNo: '',
        iEFlag: 'E',
        mtpckEndprdMarkcd: 'E',
      })
    }
  },
  data () {
    return {
      oriData: oriData(this),
      loading: false,
      readonly: false,
      paginationParam: {
        'pageSizes': [50, 100, 200, 500, 1000],
        'pageSize': 50,
      },
      formD: {
        oid: '',
      },
      btnGroup: [
        {
          key: 'Add',
          label: '新增',
          type: 'primary',
          disabled: ({ currentRow }) => {
            return !this.formD.oid
          }
        },
        {
          key: 'Save',
          label: '保存',
          type: 'primary',
          loading: false,
          disabled: ({ selectedRows }) => {
            return this.readonly
          }
        },
        {
          key: 'Delete',
          label: '删除',
          type: 'danger',
          loading: false,
          disabled ({ selectedRows }) {
            if (selectedRows && selectedRows.length > 0) {
              return selectedRows.findIndex(el => el.decDocNo) >= 0
            } else {
              return true
            }
          }
        },
      ],
    }
  },
  watch: {
    params (v) {
      if (v.seqNo) {
        this.getData(v.seqNo)
      }
    }
  },
  methods: {
    fetchData: api.getList,
    getData (seqNo) {
      this.dialogImport = false
      this.$refs.tableCard.query(seqNo ? { seqNo } : {})
    },
    getSelectedIds (prop = 'oid') {
      return new Promise(resolve => {
        const idList = (this.$refs.tableCard.getSelectedRows() || []).map(el => el[prop])
        if (idList && idList.length) {
          resolve(idList.join(','))
        } else {
          this.$message.warning('请选择数据！')
        }
      })
    },
    handleRowClick (row, event, column) {
      this.formD = row || {
        oid: '',
      }
      this.readonly = !!this.formD.decDocNo
    },
    handleChangeBefore (row, next, oldRow) {
      if (this.$refs.vcEidtForm.hasChanged()) {
        this.$confirm('数据有修改, 是否保存?', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        }).then(() => {
          this.handleSave().then(() => {
            next()
          })
        }).catch(() => {
          next()
        })
      } else {
        next()
      }
    },
    handleDelete (currentData, btn) {
      this.getSelectedIds().then(ids => {
        btn.loading = true
        this.$confirm('确认要删除所选记录？', '提示', { type: 'warning' }).then(() => {
          api.deleteByIdList(ids).then(res => {
            this.getData()
            this.$message.success('删除成功！')
          })
        }).finally(() => {
          btn.loading = false
        })
      })
    },
    handleAdd () {
      this.handleChangeBefore(this.formD, () => {
        this.$refs.tableCard.setCurrentRow()
        this.$refs.vcEidtForm.reset()
        this.formD = {
          oid: '',
        }
        this.readonly = false
      })
    },
    handleSave (currentData = {}, btn = {}) {
      return this.$refs.vcEidtForm.submit().then(data => {
        const submitFn = data.oid ? api.updateList : api.addList
        btn.loading = true
        return submitFn(Object.assign({}, data, { seqNo: this.params.seqNo })).then(res => {
          this.$refs.tableCard.setCurrentRowByKey(res.data.oid)
          this.formD = res.data
          this.getData()
          this.$message.success('保存成功')
        }).finally(() => {
          btn.loading = false
        })
      })
    },
    handleToolBtnClick (key, btn, data) {
      this['handle' + key](data, btn)
    },
    handleLoad (list = []) {
      if (list.length === 0) {
        this.handleAdd()
      }
    }
  },
  mounted () {
    if (this.params.seqNo) {
      this.getData(this.params.seqNo)
    }
  }
}
</script>
