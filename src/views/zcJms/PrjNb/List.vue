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
      v-if="currentRow && currentRow.oid"
      :visible.sync="dialogReviewSettingVisible"
      :params="currentRow"
      reviewrType="16"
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
import api from '@/api/crrc/zcJmsPrjnbhead'
import tableOption from './data'
import DialogProcess from '@/views/sas/reviewMan/ReviewFlow/DialogProcess'
import DialogReview from '@/views/zcJms/components/DialogReview'

export default {
  name: 'PrjNbList',
  components: {
    DialogReview,
    DialogProcess,
  },
  mixins: [
    listMixin({
      api: {
        delete: api.delete,
        deleteById: api.deleteById,
      },
    }),
  ],
  data () {
    return {
      tableOption: tableOption.call(this),
      visibleDialogProcess: false,
      dialogReviewSettingVisible: false,
      currentRow: null,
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
        if (row.checkStatus === '1') {
          this.$message.warning('未提转复核!')
        } else {
          this.visibleDialogProcess = true
        }
        // this.visibleDialogProcess = true
        /*
        if (row.checkStatus === '1' || row.checkStatus === '2' || row.checkStatus === '3') {
          this.visibleDialogProcess = true
        } else {
          this.$message.warning('未提转复核!')
        }
        */
      }
    },
  },
}
</script>
