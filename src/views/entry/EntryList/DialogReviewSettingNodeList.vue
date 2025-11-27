<template>
  <el-dialog
    class="el-dialog--table"
    title="流程选择"
    width="800px"
    top="5vh"
    :visible.sync="dialogVisible"
    :append-to-body="true"
    @opened="handleOpened"
  >
    <table-card
      ref="vcTableCard"
      border
      stripe
      class="noBox"
      show-radio
      no-auto-load
      height="280px"
      :visual-height="0"
      :extraParam="extraParam"
      :columns="tableColumns"
      :getList="fetchData"
      @currentChange="handleRowClick"
      @load="handleLoad"
    >
    </table-card>
    <el-divider content-position="left">复核人员</el-divider>

    <table-card
      tight
      border
      stripe
      show-radio
      no-pagination
      height="280px"
      :visual-height="0"
      :data="tableData"
      :columns="[]"
      @currentChange="handleCurrentChange"
    >
      <el-table-column prop="reviewrId" label="复核者ID" sortable></el-table-column>
      <el-table-column prop="reviewrName" label="复核者姓名" sortable></el-table-column>
      <el-table-column prop="reviewrEmail" label="复核者邮箱" sortable></el-table-column>
    </table-card>

    <div slot="footer" style="text-align: center">
      <el-button @click="done()">取消</el-button>
      <el-button
        type="primary"
        :loading="btnLoading"
        :disabled="!currentRow"
        @click="handSave"
      >选择
      </el-button>
    </div>
  </el-dialog>
</template>

<script>
import { selectSasReviewSettingStartList as getList } from '@/api/sas/reviewFlow'
import { getReviewSettingNode } from '@/api/sas/reviewSettingNode'

export default {
  name: 'DialogReviewSettingNodeList',
  props: {
    visible: Boolean,
    reviewrType: String,
    status: {
      type: String,
      default: 'A' // 默认启用状态的流程
    }
  },
  data () {
    return {
      btnLoading: false,
      currentRow: null,
      personRow: null,
      extraParam: {},
      tableData: [],
      tableColumns: [
        { 'label': '序号', 'type': 'index', 'width': '48', 'align': 'center' },
        { 'prop': 'reviewrName', 'label': '流程名称', 'align': 'center', 'width': '120' },
        { 'prop': 'reviewrTypeNm', 'label': '复核类型', 'align': 'center', 'width': '100' },
        { 'prop': 'statusNm', 'label': '状态', 'align': 'center', 'width': '60' },
        { 'prop': 'reviewSettingPerson', 'label': '复核流程' },
        { 'prop': 'updateTime', 'label': '修改时间', 'align': 'center', 'width': '140' }
      ]
    }
  },
  computed: {
    dialogVisible: {
      get () {
        return this.visible
      },
      set (v) {
        this.$emit('update:visible', v)
      }
    }
  },
  methods: {
    fetchData: getList,
    done (dialogVisible = false) {
      this.dialogVisible = dialogVisible
      this.btnLoading = false
    },
    handleLoad (list) {
      if (list.length === 0) {
        this.currentRow = null
      }
    },
    handleRowClick (row, event, column) {
      this.tableData = []
      this.currentRow = row
      this.personRow = null
      const params = {
        parentoid: row.oid,
        reviewrLevel: 1
      }
      getReviewSettingNode(params).then(res => {
        if (res.data) {
          this.tableData = (res.data[0] || {}).personList || []
        }
      })
    },
    handleOpened () {
      this.extraParam.status = this.status
      this.extraParam.reviewrType = this.reviewrType
      this.personRow = null
      this.$refs.vcTableCard.query()
    },
    handSave () {
      if (this.tableData.length && this.personRow) {
        this.btnLoading = true
        let params = {
          ...this.personRow,
          nodeOid: this.currentRow.oid
        }
        this.$emit('save', params, this.done)
      } else {
        this.$message.warning('请选择复核人员')
      }
    },
    handleCurrentChange (row) {
      this.personRow = row
    }
  }
}
</script>
