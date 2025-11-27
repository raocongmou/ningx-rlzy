<template>
  <the-page>
    <table-card
      ref="tableCard"
      border
      stripe
      showSelection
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
      <template #search_purtuceNo="{ formData }">
        <el-select v-model="formData.purtuceNo">
          <el-option value="" label="全部"></el-option>
          <el-option v-for="(option, i) in purtuceNoDropDown" :key="i" :value="option"></el-option>
        </el-select>
      </template>
    </table-card>

    <!-- 提转复核 -->
    <dialog-review
      :visible.sync="dialogReviewSettingVisible"
      :params="currentRow"
      reviewrType="19"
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
import * as api from '@/api/sas/sasNxHead'
import DialogProcess from '@/views/sas/reviewMan/ReviewFlow/DialogProcess'
import DialogReview from '@/views/zcJms/components/DialogReview'
import tableOption from './data'

export default {
  name: 'AtaApplyList',
  components: {
    DialogReview,
    DialogProcess,
  },
  mixins: [listMixin({
    api: {
      delete: api.deleteSasNxHeadByList,
      deleteById: api.deleteSasNxHeadById,
    },
  })],
  data () {
    return {
      tableOption: tableOption.call(this),
      visibleDialogProcess: false,
      dialogReviewSettingVisible: false,
      currentRow: null,
      purtuceNoDropDown: [],
    }
  },
  created () {
    this.getPurtuceNoDropDown()
  },
  methods: {
    fetchData: api.getSasNxHeadList,

    async getPurtuceNoDropDown () {
      const data = await api.getPurtuceNoDropDown(this.$store.getters.menuKey).then(res => res.data)
      this.purtuceNoDropDown = data
    },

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

    // 导出
    handleExport () {
      this.$refs.tableCard.getFormData()
    },

    // 补填单证册号
    handleFillInfo ({ currentRow }) {
      this.toDetail({
        id: currentRow.oid,
        action: 'view',
        fillAction: true,
      })
    },
  },
}
</script>
