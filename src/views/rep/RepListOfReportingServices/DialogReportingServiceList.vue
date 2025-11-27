<template>
  <el-dialog title="申报服务情况" :visible.sync="dialogVisible" width="960px" @open="handleOpen()">
    <table-card
      v-if="dialogVisible"
      ref="tableCard"
      class="x-table-card--inside"
      border
      stripe
      no-auto-load
      size="small"
      labelWidth="80px"
      height="360"
      btnGroup="refresh"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="columns"
      :getList="fetchData"
      :extraParam="queryForm"
    >
      <template #toolbarExtraContent>
        <el-button
          type="primary"
          icon="el-icon-back"
          size="mini"
          @click="handleBack"
        >返回
        </el-button>
        <el-button
          type="primary"
          icon="el-icon-download"
          size="mini"
          :loading="loadingExport"
          @click="handleExport"
        >导出
        </el-button>
      </template>
    </table-card>
  </el-dialog>
</template>

<script>
import { selectReportingServicesInfo, exportReportingServicesInfo } from '@/api/rep/invEntryComparisonCheck'

export default {
  props: {
    queryForm: {
      type: Object,
      default: () => ({}),
    },
    params: {
      type: Object,
      default: () => ({
        entProperty: ''
      }),
    },
  },
  data () {
    return {
      loadingExport: false,
      dialogVisible: false,
    }
  },
  computed: {
    columns () {
      const colOne = [
        {
          width: '100',
          prop: 'agentCode',
          label: '申报单位代码',
        },
        { width: '160', prop: 'agentName', label: '申报单位名称' },
        { width: '100', prop: 'ieflag', label: '进出口标识' },
        { width: '150', prop: 'entryId', label: '海关编号' },
        { width: '150', prop: 'dclTime', label: '申报日期' },
        { width: '150', prop: 'chkStatus', label: '处理状态' },
        { width: '150', prop: 'approveNote', label: '处理原因' },
      ]

      const colTwo = [
        {
          width: '100',
          prop: 'overseasConsignorCode',
          label: '境外收货人代码',
        },
        { width: '160', prop: 'overseasConsignorCname', label: '境外收货人名称' },
        { width: '100', prop: 'ieflag', label: '进出口标识' },
        { width: '150', prop: 'entryId', label: '海关编号' },
        { width: '150', prop: 'dclTime', label: '申报日期' },
        { width: '150', prop: 'chkStatus', label: '处理状态' },
        { width: '150', prop: 'approveNote', label: '处理原因' },
      ]
      return this.params.entProperty === '2' ? colTwo : colOne
    }
  },
  methods: {
    fetchData: selectReportingServicesInfo,
    open () {
      this.dialogVisible = true
    },
    handleBack () {
      this.dialogVisible = false
    },
    handleExport () {
      this.loadingExport = true
      exportReportingServicesInfo(this.queryForm).then(res => {
        this.$message.success('导出成功！')
      }).finally(() => {
        this.loadingExport = false
      })
    },
    handleOpen () {
      this.$nextTick(() => {
        this.$refs.tableCard.query()
      })
    },
  },
  created () {
  },
}
</script>
