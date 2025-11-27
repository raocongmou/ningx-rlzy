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
            <el-button @click="getData" type="primary" size="mini" icon="el-icon-search">搜索</el-button>
            <el-button @click="handleResetFiled" size="mini">清除</el-button>
          </div>
        </div>
      </x-dynamic-form>
    </div>
    <table-card
      ref="tableCard"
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
      :getList="fetchData"
      @extraBtnAction="handleActions">
    </table-card>
  </the-page>
</template>
<script>
import * as api from '@/api/sas/noticeArrival'
import oriData from './data.js'
import TableCard from '@/components/TableCard'

export default {
  name: 'ImportGoodsReceNoteList',
  inject: {
    parentWindowRouterPush: {
      default: ''
    }
  },
  components: {
    TableCard
  },
  data () {
    return {
      oriData: oriData(this),
      formD: {},
      btnGroup: [
        { key: 'Export', label: '导出', type: 'primary', icon: 'el-icon-download', loading: false },
        { key: 'Print', label: '打印', type: 'primary', icon: 'el-icon-printer' }
      ]
    }
  },
  computed: {
    queryParam () {
      return {}
    }
  },
  methods: {
    fetchData: api.selectZcNoticeArrivalList,
    handleResetFiled () {
      this.$refs.vcDynamicForm.resetForm()
    },
    handleActions (key, btn, data) {
      const row = btn.currentRow ? btn : data.currentRow
      this[`handle${key}`](row, btn)
    },
    handleExport (row, btn) {
      btn.loading = true
      api.exportCollectCount(this.formD).finally(() => {
        btn.loading = false
      })
    },
    handlePrint (row) {
      this.$router.push({
        path: this.$route.path,
        query: {
          _page: 'Print',
          id: row.oid,
          fbizNo: row.fbizNo, // 业务单编码
          fcustomsNum: row.fcustomsNum, // 报关单号
          fpurOrderNum: row.fpurOrderNum, // 订单编号
          tradeScpe: row.tradeScpe // 贸易类型
        }
      })
    },
    getData () {
      this.$refs.vcDynamicForm.submit().then(data => {
        this.formD = data
        this.$refs.tableCard.query(data)
      })
    },
    activated () {
      if (this.$route.meta.isUseCache) {
        this.getData()
        this.$route.meta.isUseCache = false
      }
    }
  },
  mounted () {
    this.$nextTick(() => {
      this.getData()
    })
  }
}
</script>
