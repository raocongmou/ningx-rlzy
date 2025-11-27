<template>
  <div style="padding-top: 5px">
    <table-card
      ref="tableCard"
      border
      stripe
      tight
      no-auto-load
      size="mini"
      btnGroup="refresh"
      labelWidth="96px"
      noPagination
      min-height="220px"
      height="220px"
      :visual-height="0"
      :columns="tableOption.columns"
      :extraBtns="currentFormAction === 'view' ? tableOption.btnGroup : tableOption.btnGroupEdit"
      :getList="fetchData"
      :extraParam="extraParams"
      @extraBtnAction="handleToolBtnClick"
      @currentChangeBefore="handleCurrentChangeBefore"
      @currentChange="handleCurrentChange"
    >
    </table-card>

    <detail-form
      ref="detailForm"
      style="margin-bottom: 20px"
      :readonly="currentFormAction === 'view'"
      :params="detailFormParams"
    ></detail-form>
  </div>
</template>

<script>
import {
  selectZcAtaApplistList,
  deleteZcAtaApplistByList
} from '@/api/crrc/zcAtaApplist'
import DetailForm from './DetailForm'
import tableOption from './tableOption'

export default {
  name: 'TempInCountry',
  components: {
    DetailForm
  },
  props: {
    readonly: Boolean,
    headInfo: {
      type: Object,
      default: () => ({
        dataNo: ''
      })
    }
  },
  data () {
    return {
      currentFormAction: 'view', // 'view,add,edit'
      currentRow: null,
      tableOption: tableOption.call(this)
    }
  },
  computed: {
    extraParams () {
      return {
        dataNo: this.headInfo.dataNo
      }
    },
    detailFormParams () {
      return {
        dataNo: this.extraParams.dataNo,
        oid: this.currentFormAction === 'add' ? '' : (this.currentRow || {}).oid
      }
    }
  },
  methods: {
    fetchData: selectZcAtaApplistList,

    handleToolBtnClick (key, btn, data) {
      this['handle' + key](data, btn)
    },

    handleView (row) {
      this.$router.push({
        path: this.$route.path,
        query: {
          _page: 'Detail',
          id: row.oid,
          action: 'view'
        }
      })
    },

    handleAdd () {
      this.currentFormAction = 'add'
    },

    handleEdit () {
      this.currentFormAction = 'edit'
    },

    handleDelete ({ currentRow }) {
      this.$confirm('确认要删除所选记录？', '提示', { type: 'warning' }).then(() => {
        deleteZcAtaApplistByList(currentRow.oid).then(res => {
          this.$message.success('删除成功！')
          this.$refs.tableCard.refresh()
        })
      }).catch(_ => _)
    },

    handleSave () {
      this.$refs.detailForm.save().then(res => {
        if (this.currentFormAction === 'add') {
          this.$refs.tableCard.query()
        } else {
          this.$refs.tableCard.refresh()
        }
        this.$message.success('保存成功！')
      })
    },

    handleCancelSave () {
      this.currentFormAction = 'view'
    },

    handleCurrentChangeBefore (row, done) {
      done()
    },

    handleCurrentChange (row) {
      this.currentRow = row
      this.currentFormAction = 'view'
    }
  },
  mounted () {
    this.$nextTick(() => {
      this.$refs.tableCard.query(this.extraParams)
    })
  }
}
</script>
