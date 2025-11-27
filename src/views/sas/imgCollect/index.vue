<template>
  <the-page style="position: relative;">
    <table-card
      ref="tableCard"
      v-loading="loading"
      class="x-table-card--normal pl-10"
      border
      stripe
      size="small"
      :extraParam="tableQuery"
      :extraBtns="btnGroup"
      labelWidth="80px"
      height="360px"
      noAutoLoad
      @extraBtnAction="handleToolBtnClick"
      btnGroup="refresh,search"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="columns"
      :form="oriData.form"
      :getList="fetchData">
      <span slot="header">{{ titleText }}</span>
    </table-card>
  </the-page>
</template>
<script>
import { getImgCollect, outputTotalExcel } from '@/api/sas/docPackage'
import oriData from './data'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'
export default {
  name: 'imgCollect',
  components: {
    ThePage,
    TableCard
  },
  data () {
    return {
      loading: false,
      oriData,
      tableQuery: {
        docTypecd: '',
        iEFlag: '',
        seqNo: '',
        supvModecd: ''
      },
      btnGroup: [
        { key: 'Export', label: '导出', type: 'primary', icon: '' },
        // { key: 'Back', label: '返回', type: 'primary', icon: '' },
      ]
    }
  },
  watch: {
    '$route': function (newV, oldV) {
      if (newV.name === 'imgCollect' && (oldV.path.indexOf('exportGoods') >= 0 || oldV.path.indexOf('importGoods') >= 0)) {
        this.setQuery()
        this.$refs.tableCard.query()
      }
    }
  },
  created () {
    this.setQuery()
  },
  computed: {
    titleText: function () {
      console.log(this.isSupvModecd())
      let txt1 = this.tableQuery.docTypecd === '1' ? '账册' : '手册'
      let txt2 = this.tableQuery.iEFlag === 'I' ? '进口' : '出口'
      let txt3 = this.isSupvModecd() ? '(一般贸易)' : ''
      return (this.isSupvModecd() ? '' : txt1) + txt2 + '料号汇总情况表' + txt3
    },
    columns () {
      const hiddenNames = ['putrecNo']
      return oriData.columns.filter(item => {
        if (this.isSupvModecd()) {
          return !hiddenNames.includes(item.prop)
        } else {
          return true
        }
      })
    }
  },
  methods: {
    fetchData: getImgCollect,
    setQuery () {
      this.tableQuery.docTypecd = this.$route.query.docTypecd
      this.tableQuery.iEFlag = this.$route.query.iEFlag
      this.tableQuery.seqNo = this.$route.query.seqNo
      this.tableQuery.supvModecd = this.$route.query.supvModecd
    },
    isSupvModecd () {
      return ['0110', '1300', '2600', '3010', '3339', '4561'].includes(this.$route.query.supvModecd)
    },
    handleToolBtnClick (key) {
      if (this['handle' + key]) {
        this['handle' + key]()
      }
    },
    handleBack () {
      this.$router.back(-1)
    },
    handleExport () {
      outputTotalExcel(this.tableQuery).then(res => {})
    }
  },
  mounted () {
    this.$nextTick(function () {
      this.$refs.tableCard.query()
    })
  }
}
</script>
