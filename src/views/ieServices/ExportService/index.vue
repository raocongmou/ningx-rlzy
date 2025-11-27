<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>查询条件</span></div>
      <x-dynamic-form
        ref="vcDynamicForm"
        class="cus-form x-query-form"
        size="mini"
        :fields="oriData.form">
        <div class="clearfix" style="width: 100%; margin-top: 10px">
          <div class="float-right">
            <el-button @click="handleQuery(false)" type="primary" size="mini" icon="el-icon-search">搜索</el-button>
            <el-button @click="handleResetFiled" size="mini">清除</el-button>
          </div>
        </div>
      </x-dynamic-form>
    </div>
    <table-card
      ref="vcTableCard"
      class="x-table-card--normal"
      border
      stripe
      no-auto-load
      size="mini"
      height="436px"
      labelWidth="80px"
      btnGroup="refresh"
      :extraBtns="btnGroup"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      actionColumnWidth="280"
      :extraParam="formD"
      :columns="oriData.tableData.columns"
      :actionColumns="actionColumns"
      @extraBtnAction="handleToolBtnActions"
      :getList="fetchData"
      @action="handleActions">
    </table-card>
    <upload-dialog
      title="导入列表"
      name="import"
      :visible.sync="visibleUploadDialog"
      :uploadAction="uploadAction"
      accept=".xls,.xlsx"
      @done="handleUploadDone"></upload-dialog>

    <send-dialog
      ref="vcSendDialog"
      :visible.sync="visibleSendDialog"
      title="报关情景"
      width="440px"
      @done="handleQuery()"></send-dialog>

    <receipt-dialog
      ref="vcReceiptDialog"
      :visible.sync="visibleReceiptDialog"
      title="回执"
      width="760px"></receipt-dialog>
    <el-dialog class="tipDialog" title="报关提醒" :modal="false" :visible.sync="visibleAlertMessageDialog" width="460px">
      <div class="msg-div">
        <p class="msg-p">超过一天未通关的单据：</p>
        <p class="bill-p">{{alertMessageData.oneStr || '无'}}</p>
        <p class="msg-p">二天内未通关的单据：</p>
        <p class="bill-p">{{alertMessageData.twoStr || '无'}}</p>
        <p class="msg-p">二天后未通关的单据：</p>
        <p class="bill-p">{{alertMessageData.tenStr || '无'}}</p>
      </div>
    </el-dialog>
  </the-page>
</template>
<script>
import oriData from './data.js'
import {
  importSasExpInfoPath,
  getList,
  deleteSasExpInfoByList,
  getAlertMessage
} from '@/api/entry/ieServices'
import TableCard from '@/components/TableCard'
import UploadDialog from '@/components/UploadDialog'
import SendDialog from './SendDialog'
import ReceiptDialog from './ReceiptDialog'

export default {
  name: 'ExportService',
  inject: {
    parentWindowRouterPush: {
      default: '',
    },
  },
  components: {
    TableCard,
    UploadDialog,
    SendDialog,
    ReceiptDialog,
  },
  data () {
    return {
      oriData: oriData(this),
      uploadAction: importSasExpInfoPath(),
      visibleUploadDialog: false,
      visibleSendDialog: false,
      visibleReceiptDialog: false,
      visibleAlertMessageDialog: false,
      alertMessageData: {
        oneStr: '',
        twoStr: '',
        tenStr: ''
      },
      actionColumns: [
        {
          key: 'Send',
          title: '申报',
          type: 'primary',
          icon: 'x-icon-send',
          disabled: (row) => {
            return row.status !== 'N'
          },
        },
        {
          key: 'Edit',
          title: '编辑',
          type: 'primary',
          icon: 'el-icon-edit',
          disabled: (row) => {
            return row.status === 'P'
          },
        },
        {
          key: 'Delete',
          icon: 'x-icon-trash-2',
          type: 'danger',
          title: '删除',
          disabled: (row) => {
            return row.status === 'P' || row.status === 'N'
          },
        },
        { key: 'Copy', icon: 'x-icon-copy', type: 'primary', title: '复制' },
        { key: 'View', icon: 'x-icon-eye', type: 'primary', title: '查看' },
        { key: 'Receipt', icon: 'x-icon-corner-left-down', type: 'primary', title: '回执' },
        { key: 'Print', icon: 'x-icon-printer', type: 'primary', title: '打印' },
      ],
      formD: {},
      btnGroup: [
        { key: 'New', label: '新增', type: 'primary', icon: 'el-icon-plus' },
        { key: 'Import', label: '导入', type: 'primary', icon: 'el-icon-upload' },
      ],
    }
  },
  computed: {
    queryParam () {
      return {}
    },
  },
  methods: {
    fetchData: getList,
    handleQuery (isRefresh = true) {
      this.$refs.vcDynamicForm.submit().then(params => {
        this.formD = params
        this.$refs.vcTableCard.query(this.formD, isRefresh)
      })
    },
    handleResetFiled () {
      this.$refs.vcDynamicForm.resetForm()
    },
    handleToolBtnActions (key) {
      if (key === 'New') {
        this.handleNew()
      } else if (key === 'Import') {
        this.visibleUploadDialog = true
      }
    },
    handleNew () {
      this.$router.push('/entry/ExportServiceEdit')
    },
    handleEdit (row) {
      this.$router.push({
        path: '/entry/ExportServiceEdit',
        query: {
          ...this.$route.query,
          seqNo: row.oid,
        },
      })
    },
    handleView (row) {
      this.$router.push({
        path: '/entry/ExportServiceView',
        query: {
          ...this.$route.query,
          seqNo: row.oid,
        },
      })
    },
    handleDelete (row) {
      this.$confirm('将永久删除记录，是否继续？', '删除', {
        type: 'warning',
        confirmButtonText: '删除',
      }).then(() => {
        deleteSasExpInfoByList(row.oid).then(res => {
          this.handleQuery()
          this.$message.success('删除成功！')
        })
      }).catch(() => {
      })
    },
    handleCopy (row) {
      this.$router.push({
        path: '/entry/ExportServiceCopy',
        query: {
          ...this.$route.query,
          seqNo: row.oid,
        },
      })
    },
    handleSend (row) {
      this.$refs.vcSendDialog.open({ tradeMode: row.tradeMode, oid: row.oid })
    },
    handlePrint (row) {
      this.$router.push({
        path: '/entry/ExportServicePrint',
        query: {
          ...this.$route.query,
          bizNo: row.bizNo, // 业务单号
          seqNo: row.seqNo,
          oid: row.oid,
          iEPort: row.iEPort,
          sceneType: row.sceneType,
        },
      })
    },
    // 回执
    handleReceipt (row) {
      this.$refs.vcReceiptDialog.open(row)
    },
    handleActions (key, row) {
      this[`handle${key}`](row)
    },
    handleUploadDone (v) {
      this.$message.success('导入成功！')
      this.handleQuery()
    },
  },
  created () {
  },
  mounted () {
    setTimeout(() => {
      this.handleQuery()
    }, 300)
    getAlertMessage().then(res => {
      if (res.data) {
        if (res.data.alertMessageOneList.length > 0) {
          this.alertMessageData.oneStr = res.data.alertMessageOneList.join(',')
        }
        if (res.data.alertMessageTwoList.length > 0) {
          this.alertMessageData.twoStr = res.data.alertMessageTwoList.join(',')
        }
        if (res.data.alertMessageTenList.length > 0) {
          this.alertMessageData.tenStr = res.data.alertMessageTenList.join(',')
        }
        this.visibleAlertMessageDialog = true
      }
    })
  },
  activated () {
    if (this.$route.meta.isUseCache) {
      this.handleQuery()
      this.$route.meta.isUseCache = false
    }
  },
}
</script>
<style lang="scss" scoped>
.tipDialog {
  .el-dialog__header {
    padding: 10px;
  }
}
.msg-div {
  p {
    margin-bottom: 5px;
  }
  .bill-p {
    line-height: 1.5em;
    background-color: #eee;
    padding: 5px;
  }
  .msg-p {
    font-size: 14px;
    font-weight: 600;
  }
}
.entry-list-box {
  margin: 0 auto;

  .title-bar {
    line-height: 48px;
    border-top: 3px solid #e7eaec;
    border-bottom: 1px solid #e7eaec;
    padding: 0 15px;
  }

  .search-box {
    background: #fff;
    margin-bottom: 15px;

    .form-box {
      padding: 15px;
    }
  }

  .table-box {
    background: #fff;

    .tab-box {
      padding: 15px;
    }
  }
}
.cus-form {
  display: flex;
  flex-wrap: wrap;
}

.cus-form > .el-form-item {
  flex: 0 0 33.33%;
  padding: 0 5px;
  margin: 0 0 10px 0;
  width: 33%;
}
</style>
