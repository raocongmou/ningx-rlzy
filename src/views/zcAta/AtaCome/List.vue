<template>
  <the-page>
    <table-card
      ref="tableCard"
      border
      stripe
      size="small"
      btnGroup="refresh,search"
      labelWidth="110px"
      :columns="tableOption.columns"
      :form="tableOption.form"
      :extraBtns="tableOption.btnGroup"
      :getList="fetchData"
      @extraBtnAction="handleToolBtnClick"
      @currentChange="handleCurrentChange"
    >
    </table-card>

    <!-- 提转复核 -->
    <dialog-review
      :visible.sync="dialogReviewSettingVisible"
      :params="currentRow"
      reviewrType="21"
      @success="refresh()"
    />

    <!-- 查看复核过程 -->
    <dialog-process
      v-if="currentRow && currentRow.oid"
      :visible.sync="visibleDialogProcess"
      :params="{billOid: currentRow.oid}"
    />
  </the-page>
</template>

<script>
import listMixin from '@/mixins/listMixin'
import api from '@/api/crrc/zcAtaComehead2'
import DialogProcess from '@/views/sas/reviewMan/ReviewFlow/DialogProcess'
import tableOption from './data'
import DialogReview from '@/views/zcJms/components/DialogReview'

export default {
  name: 'AtaComeList',
  components: {
    DialogReview,
    DialogProcess
  },
  mixins: [listMixin({
    api: {
      delete: api.delete,
      deleteById: api.delete
    }
  })],
  data () {
    return {
      tableOption: tableOption.call(this),
      visibleDialogProcess: false,
      dialogReviewSettingVisible: false,
      currentRow: null
    }
  },
  methods: {
    fetchData: api.query,

    handleCurrentChange (row) {
      this.currentRow = row
    },

    // 提转复核
    handleReview ({ currentRow }) {
      this.dialogReviewSettingVisible = true
    },

    // 查看复核过程
    handleViewProcess ({ currentRow }) {
      const row = currentRow
      if (row) {
        if (row.checkStatus === '1' || row.checkStatus === '2' || row.checkStatus === '3') {
          this.visibleDialogProcess = true
        } else {
          this.$message.warning('未提转复核!')
        }
      }
    },

    // 补填进境日期
    handleFillInfo ({ currentRow }) {
      this.toDetail({
        id: currentRow.oid,
        action: 'view',
        fillAction: true
      })
    }
  }
}
</script>
