<template>
  <the-page>
    <table-card
      ref="tableCard"
      border
      stripe
      size="small"
      btnGroup="refresh,search"
      labelWidth="96px"
      row-class-name="text-center"
      header-cell-class-name="text-center"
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
      reviewrType="15"
      @success="refresh()"
    />

    <!-- 查看复核过程 -->
    <!--<dialog-process
      v-if="currentRow && currentRow.oid"
      :visible.sync="visibleDialogProcess"
      :params="{billOid: currentRow.oid}"
    />-->
    <dialog-review-flow
      v-if="currentRow && currentRow.oid"
      :visible.sync="visibleDialogProcess"
      :params="{billOid: currentRow.oid}"></dialog-review-flow>
  </the-page>
</template>

<script>
import listMixin from '@/mixins/listMixin'
import api from '@/api/crrc/zcJmsPrjjchead'
import tableOption from './data'
import DialogReviewFlow from '@/views/sas/reviewMan/ReviewFlow/DialogReviewFlow'
import DialogReview from '@/views/zcJms/components/DialogReview'

export default {
  name: 'GdsSupervisionRemoveList',
  components: {
    DialogReview,
    DialogReviewFlow
  },
  mixins: [
    listMixin({
      api: {
        delete: api.delete,
        deleteById: api.deleteById
      }
    })
  ],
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
    }
  }
}
</script>
