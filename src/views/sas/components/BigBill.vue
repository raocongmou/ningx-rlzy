<template>
  <div class="info-tab-item">
    <table-card
      ref="tableCard"
      v-loading="loading"
      class="noBox"
      border
      stripe
      size="small"
      :extraBtns="btnGroup"
      btnGroup="refresh"
      noAutoLoad
      :extraParam="seqNoQuery"
      @extraBtnAction="handleToolBtnClick"
      labelWidth="80px"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="oriData.columns"
      height="360"
      :getList="fetchData">
    </table-card>
    <div v-if="exportExcelloading" class="exportExcelloading"
    v-loading="exportExcelloading"
    element-loading-text="正在导出..."
    element-loading-spinner="el-icon-loading"
    element-loading-background="rgba(255,255,255,1)"
    ></div>
  </div>
</template>
<script>
import { getSasDocInvList, exportSasDocInvList } from '@/api/sas/docHead'
import oriData from './data.js'
import TableCard from '@/components/TableCard'
export default {
  components: {
    TableCard
  },
  data () {
    return {
      oriData,
      loading: false,
      exportExcelloading: false,
      columns: [],
      seqNoQuery: {},
      btnGroup: [{ key: 'Export', label: '导出', type: 'primary', icon: '' }]
    }
  },
  props: {
    seqNo: {
      type: String,
      default: ''
    }
  },
  methods: {
    fetchData: getSasDocInvList,
    // 导出
    handleExport () {
      this.exportExcelloading = true
      let params = { seqNo: this.seqNo }
      exportSasDocInvList(params).then(res => {
        this.exportExcelloading = false
        this.$message.success('导出完成')
      }).catch(e => {
        this.exportExcelloading = false
      })
    },
    handleToolBtnClick (key) {
      if (this['handle' + key]) {
        this['handle' + key]()
      }
    },
  },
  created () {
    this.seqNoQuery = {
      seqNo: this.seqNo
    }
  },
  activated () {
    this.seqNoQuery = {
      seqNo: this.seqNo
    }
    this.columns = this.oriData.columns
    this.$refs.tableCard.query()
  }
}
</script>
<style lang="scss" scoped>
  .formBox {
    border: 1px solid #ebeef5;
    padding: 20px;
    background: #fff;
    margin-bottom: 10px;
    .formBox-title {
      padding-bottom: 10px;
    }
  }
</style>
