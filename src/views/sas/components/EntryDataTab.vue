<template>
  <div class="info-tab-item">
    <table-card
      ref="tableCard"
      v-loading="loading"
      class="x-table-card--normal"
      border
      stripe
      noAutoLoad
      size="small"
      labelWidth="80px"
      btnGroup="refresh"
      v-model="list"
      :extraParam="tableQuery"
      @row-click="handleRowClick"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="oriData.columnsEntry"
      height="auto"
      :getList="fetchData">
    </table-card>
    <el-tabs type="border-card" @tab-click="handleTabClick" value="check">
      <el-tab-pane name="check" label="核注清单">
        <check-bill ref="checkBill"  v-if="activeTabName === 'check'" :formInfo="formInfo" :rltDecSeqNo="rltDecSeqNo" :seqNo="seqNo"></check-bill>
      </el-tab-pane>
      <el-tab-pane name="entry" label="报关单">
        <entry-bill :rltDecSeqNo="rltDecSeqNo" v-if="activeTabName === 'entry'" :formInfo="formInfo" :oid="oid" :seqNo="seqNo"></entry-bill>
      </el-tab-pane>
      <el-tab-pane name="packing" label="装箱单">
        <packing-bill v-if="activeTabName === 'packing'" :formInfo="formInfo" :oid="oid" :seqNo="seqNo"></packing-bill>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script>
import * as api from '@/api/sas/docEntryHead'
import CheckBill from './CheckBill'
import EntryBill from './EntryBill'
import PackingBill from './PackingBill'
import TableCard from '@/components/TableCard'
import oriData from './data.js'
export default {
  components: {
    TableCard,
    CheckBill,
    EntryBill,
    PackingBill
  },
  props: {
    seqNo: {
      type: String,
      default: ''
    },
  },
  data () {
    return {
      oriData,
      loading: false,
      oid: '',
      formInfo: {},
      rltDecSeqNo: '',
      list: [],
      activeTabName: 'check'
    }
  },
  watch: {
    list: function (v) {
      if (v.length > 0) {
        this.oid = v[0].oid
        this.formInfo = v[0]
      }
    },
  },
  methods: {
    fetchData: api.getSasDocDecHeadList,
    getHeadInfo (id) {
      if (id) {
        api.getSasDocDecHeadInfo(id).then(res => {
          if (res.data) {
            this.formInfo = res.data
          }
        })
      }
    },
    handleRowClick (row, event, column) {
      this.oid = row.oid
      this.rltDecSeqNo = row.rltDecSeqNo
      this.getHeadInfo(row.oid)
      // this.$refs.checkBill.getData(this.oid)
    },
    handleTabClick (d) {
      this.activeTabName = d.name
    },
  },
  created () {
    this.tableQuery = {
      seqNo: this.seqNo
    }
  },
  activated () {
    this.tableQuery = {
      seqNo: this.seqNo
    }
    this.$refs.tableCard.query()
  }
}
</script>
