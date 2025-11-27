<template>
  <el-dialog title="申报异常要素" :visible.sync="dialogVisible" width="960px" @open="handleOpen()">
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
import { selExceptionInfo, exportExceptionExcel } from '@/api/erp/erpDeclareElements'

export default {
  props: {
    queryForm: {
      type: Object,
      default: () => ({}),
    },
  },
  data () {
    return {
      loadingExport: false,
      dialogVisible: false,
      columns: [
        {
          width: '100',
          prop: 'isUsefule',
          label: '是否有效',
          formatter: (row) => {
            return { 'N': '否', 'Y': '是' }[row.isUsefule] || '是'
          },
        },
        { width: '140', prop: 'gdsMtno', label: '物资编码' },
        { width: '140', prop: 'gdecd', label: '商品编码' },
        { prop: 'normGdsSpcfModelDesc', label: '规范申报要素' },
      ],
    }
  },
  methods: {
    fetchData: selExceptionInfo,
    open () {
      this.dialogVisible = true
    },
    handleBack () {
      this.dialogVisible = false
    },
    handleExport () {
      this.loadingExport = true
      exportExceptionExcel(this.queryForm).then(res => {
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
