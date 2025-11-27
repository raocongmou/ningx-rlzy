<template>
  <the-page isBack @click="handleBack">
    <template #headerExtra>
      <el-button icon="el-icon-download" @click="$refs.vcLodopPrint.downloadPDFByApi('test')">导出</el-button>
      <el-button @click="$refs.vcLodopPrint.previewHtml(1)">预览HTML</el-button>
      <el-button @click="$refs.vcLodopPrint.preview(1)">预览</el-button>
      <el-button icon="el-icon-printer" @click="handlePrint()">打印</el-button>
    </template>
    <lodop-print
      ref="vcLodopPrint"
      class="preview-box"
      :print-css="printCss"
    >
      <lodop-print-page
        style="background-color: #fff; height: auto"
        :padding="[10, 20]"
      >
        <print-content :params="params"></print-content>
      </lodop-print-page>
    </lodop-print>
  </the-page>
</template>
<script>
import { objectFill } from '@/utils/commonFn'
import pageDetailMixin from '@/mixins/pageDetailMixin'
import LodopPrint from '@/components/LodopPrint'
import LodopPrintPage from '@/components/LodopPrint/LodopPrintPage'
import PrintContent from './components/PrintContent'

export default {
  name: 'ImportGoodsReceNotePrint',
  components: {
    LodopPrint,
    LodopPrintPage,
    PrintContent
  },
  mixins: [pageDetailMixin],
  data () {
    return {
      printCss: ''
    }
  },
  computed: {
    params () {
      const query = this.bookRoute ? this.bookRoute.query : this.$route.query
      return objectFill({
        // oid: query.id,
        fBizNo: query.fbizNo, // 业务单编码
        fCustomsNum: query.fcustomsNum, // 报关单号
        fPurOrderNum: query.fpurOrderNum, // 订单编号
        tradeScpe: query.tradeScpe, // 贸易类型
      }, query)
    }
  },
  methods: {
    handlePrint () {
      this.$confirm('将直接打印（使用系统默认打印机），不再提供打印设置！', '直接打印', {
        confirmButtonText: '直接打印',
        type: 'warning'
      }).then(() => {
        this.$refs.vcLodopPrint.print()
      }).catch(_ => _)
    }
  },
  mounted () {
    /* webpackChunkName: "ImportGoodsReceNotePrintCss" */
    /* webpackMode: "lazy" */
    import('@/styles/dart/prints/ImportGoodsReceNote.scss').then(res => {
      this.printCss = res.default[0][1]
    })
  }
}
</script>
<style lang="scss" scoped>
.preview-box::v-deep {
  @import "./print";
}
</style>
