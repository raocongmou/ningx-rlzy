<template>
  <div>
    <detail-form
      ref="detailForm"
      style="margin-bottom: 20px"
      :readonly="currentFormAction === 'view'"
      :params="detailFormParams"
    ></detail-form>

    <table-card
      ref="tableCard"
      border
      stripe
      tight
      no-auto-load
      size="small"
      btnGroup="refresh"
      labelWidth="96px"
      :columns="tableOption.columns"
      :extraBtns="currentFormAction === 'view' ? tableOption.btnGroup : tableOption.btnGroupEdit"
      :getList="fetchData"
      :extraParam="extraParams"
      @extraBtnAction="handleToolBtnClick"
      @currentChangeBefore="handleCurrentChangeBefore"
      @currentChange="handleCurrentChange"
    >
    </table-card>

    <DialogExchangeRate
      :visible.sync="visibleDialogExchangeRate"
      :headInfo="headInfo"
      @success="refresh()"
    ></DialogExchangeRate>
  </div>
</template>

<script>
import api, { exportExcel } from '@/api/sas/sasInvDt'
import DetailForm from './DetailForm'
import tableOption from './tableOption'
import DialogExchangeRate from './DialogExchangeRate'

export default {
  name: 'GoodsInfo',
  components: {
    DetailForm,
    DialogExchangeRate,
  },
  props: {
    readonly: Boolean,
    headInfo: {
      type: Object,
      default: () => ({
        seqNo: '',
      }),
    },
  },
  data () {
    return {
      visibleDialogExchangeRate: false,
      currentFormAction: 'view', // 'view,add,edit'
      uploadDialogVisible: false,
      currentRow: null,
      tableOption: tableOption.call(this),
    }
  },
  computed: {
    extraParams () {
      return {
        seqNo: this.headInfo.seqNo,
      }
    },
    detailFormParams () {
      return {
        seqNo: this.extraParams.seqNo,
        oid: this.currentFormAction === 'add' ? '' : (this.currentRow || {}).oid,
      }
    },
  },
  methods: {
    fetchData: api.query,

    refresh () {
      this.$refs.tableCard.refresh()
    },

    handleToolBtnClick (key, btn, data) {
      this['handle' + key](data, btn)
    },

    handleExport (data, btn) {
      btn.loading = true
      exportExcel(this.extraParams).then(res => {
        this.$message.success('导出成功！')
      }).finally(() => {
        btn.loading = false
      })
    },

    handleEdit () {
      this.currentFormAction = 'edit'
    },

    handleSetCurrRate () {
      this.visibleDialogExchangeRate = true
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
    },
  },
  mounted () {
    this.$nextTick(() => {
      this.$refs.tableCard.query(this.extraParams)
    })
  },
}
</script>
