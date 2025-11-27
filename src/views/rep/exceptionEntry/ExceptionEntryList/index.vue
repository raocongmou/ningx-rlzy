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
      actionColumnWidth="80"
      :extraParam="formD"
      :columns="oriData.tableData.columns"
      :actionColumns="actionColumns"
      @extraBtnAction="handleActions"
      :getList="fetchData"
      @action="handleActions">
    </table-card>
  </the-page>
</template>
<script>
import oriData from './data.js'
import {
  getList, exportExcel,
} from '@/api/rep/exceptionEntry'
import TableCard from '@/components/TableCard'

export default {
  name: 'ExceptionEntryList',
  inject: {
    parentWindowRouterPush: {
      default: '',
    },
  },
  components: {
    TableCard,
  },
  data () {
    return {
      oriData: oriData(this),
      alertMessageData: {
        oneStr: '',
        twoStr: '',
        tenStr: '',
      },
      actionColumns: [
        { key: 'View', icon: 'x-icon-eye', type: 'primary', title: '查看' },
      ],
      formD: {},
      btnGroup: [
        {
          key: 'Export',
          label: '导出',
          type: 'primary',
          icon: 'el-icon-download',
          loading: false,
          // disabled ({ currentRow, selectedRows }) {
          //   return selectedRows.length !== 1
          // }
        },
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
    handleView (row) {
      this.$router.push({
        path: '/rep/exceptionEntry/ExceptionEntryDetail',
        query: {
          seqNo: row.seqNo,
          seqNoCus: row.seqNoCus,
          readonly: true,
        },
      })
    },
    handleActions (key, btn, row) {
      this[`handle${key}`](btn, row)
    },
    handleExport (btn, rows) {
      btn.loading = true
      this.$refs.vcDynamicForm.submit().then(params => {
        exportExcel(params).then(res => {
          this.$message.success('导出成功！')
        }).finally(() => {
          btn.loading = false
        })
      })
    },
  },
  created () {
  },
  mounted () {
    setTimeout(() => {
      this.handleQuery()
    }, 300)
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
