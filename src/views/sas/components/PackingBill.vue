<template>
  <div>
    <div class="btn-group" style="margin-top: 20px;">
      <el-button type="primary" @click="handleExport" size="mini">导出</el-button>
    </div>
    <table-card
      ref="tableCard"
      v-loading="loading"
      class="x-table-card--normal"
      border
      stripe
      size="small"
      labelWidth="80px"
      noAutoLoad
      :extraParam="tableQuery"
      btnGroup="refresh"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="oriData.columnsPacking"
      height="360"
      :getList="fetchData">
    </table-card>
  </div>
</template>
<script>
import * as api from '@/api/sas/docEntryList'
import { downloadFile } from '@/utils/download'
import TableCard from '@/components/TableCard'
import oriData from './data.js'
export default {
  components: {
    TableCard
  },
  props: {
    seqNo: {
      type: String,
      default: ''
    },
    oid: {
      type: String,
      default: ''
    },
    formInfo: {
      type: Object
    }
  },
  watch: {
    'formInfo.oid': function (v) {
      if (v) {
        this.tableQuery.parentOid = v
        this.$refs.tableCard.query()
      }
    }
  },
  data () {
    return {
      form: {},
      oriData,
      loading: false,
      tableQuery: {
        parentOid: ''
      },
      exportParams: {
        seqNo: '',
        rltDocDecOid: ''
      }
    }
  },
  created () {
    this.tableQuery.parentOid = this.formInfo.oid
    this.exportParams.rltDocDecOid = this.formInfo.rltDocDecOid
    this.exportParams.seqNo = this.seqNo
  },
  mounted: function () {
    this.$nextTick(function () {
      this.$refs.tableCard.query()
    })
  },
  methods: {
    fetchData: api.getPackingList,
    handleExport () {
      if (this.formInfo.oid) {
        let options = {
          url: '/api/sas/sasDocDecContainer/exportContainer',
          params: {
            seqNo: this.formInfo.seqNo,
            rltDocDecOid: this.formInfo.oid,
            expType: '1'
          }
        }
        downloadFile(options)
      }
    }
  },
}
</script>
