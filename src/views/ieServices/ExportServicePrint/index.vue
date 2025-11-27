<template>
  <lodop-print
    ref="vcLodopPrint"
    title="进出口服务打印"
    class="print-wrapper print-wrapper--lodop-print"
    :print-css="pageEntryCss">
    <header class="print-header">
      <div class="print-title-bar clearfix" style="padding: 0;">
        <div class="tool float-left" style="float: left">
          <el-button @click="handleBack" icon="el-icon-back">返回</el-button>
          <span class="tit h5">打印预览</span>
        </div>
        <div class="action float-right" style="float: right">
          <el-checkbox-group v-model="selectedPages" :min="1" style="margin-right: 20px; display: inline-block;">
            <el-checkbox label="1" v-if="!isNASHA">舱单</el-checkbox>
            <el-checkbox label="2">报关单</el-checkbox>
            <el-checkbox label="3" v-if="!isNASHA">柜在场信息</el-checkbox>
            <el-checkbox label="4" v-if="isBondedCheckList">保税核注清单</el-checkbox>
            <el-checkbox label="5">放行通知书</el-checkbox>
          </el-checkbox-group>
          <!--<el-button @click="$refs.vcLodopPrint.preview(1)">打印预览（纵）</el-button>-->
          <!--<el-button @click="$refs.vcLodopPrint.preview(2)">打印预览（横）</el-button>-->
          <!--<el-button @click="$refs.vcLodopPrint.downloadPDF()">下载</el-button>-->
          <el-button
            title="下载PDF"
            icon="el-icon-download"
            :loading="loadingDownload"
            @click="handleDownload"
          >下载
          </el-button>
          <el-button type="primary" @click="handlePrint" title="打印">
            <svg-icon icon-class="print"></svg-icon>
          </el-button>
        </div>
      </div>
    </header>
    <section class="print-main">
      <div class="print-content">
        <!--舱单-->
        <lodop-print-page-group title="舱单" orientation="portrait" v-if="!isNASHA && selectedPages.includes('1')">
          <page-manifest ref="elPrint" :param="queryD"></page-manifest>
        </lodop-print-page-group>

        <!--报关单-->
        <lodop-print-page-group title="报关单" orientation="landscape" v-if="selectedPages.includes('2')">
          <page-entry ref="elPrint2" :param="queryD"></page-entry>
        </lodop-print-page-group>

        <!--柜在场信息-->
        <lodop-print-page-group title="柜在场信息" orientation="portrait" v-if="!isNASHA && selectedPages.includes('3')">
          <page-container-info ref="elPrint3" :param="queryD"></page-container-info>
        </lodop-print-page-group>

        <!--保税核注清单-->
        <lodop-print-page-group
          title="保税核注清单"
          orientation="landscape"
          v-if="isBondedCheckList && selectedPages.includes('4')"
        >
          <page-bonded-check-list :param="queryD"></page-bonded-check-list>
        </lodop-print-page-group>

        <!--放行通知书-->
        <lodop-print-page-group title="放行通知书" orientation="portrait" v-if="selectedPages.includes('5')">
          <page-release-notice :param="queryD"></page-release-notice>
        </lodop-print-page-group>
      </div>
    </section>
  </lodop-print>
</template>

<script>
import LodopPrintPageGroup from '@/components/LodopPrint/LodopPrintPageGroup'
import LodopPrint from '@/components/LodopPrint'
import PageManifest from './PageManifest'
import PageEntry from './PageEntry'
import PageContainerInfo from './PageContainerInfo'
import PageBondedCheckList from './PageBondedCheckList'
import PageReleaseNotice from './PageReleaseNotice'

export default {
  name: 'ExportServicePrint',
  components: {
    LodopPrintPageGroup,
    LodopPrint,
    PageManifest,
    PageEntry,
    PageContainerInfo,
    PageBondedCheckList,
    PageReleaseNotice,
  },
  data () {
    return {
      pageEntryCss: '',
      pageList: [], // 打印页面列表
      selectedPages: [], // 已选择页面
      loadingDownload: false,
    }
  },
  computed: {
    queryD () {
      return {
        oid: this.$route.query.oid,
        seqNo: this.$route.query.seqNo,
        iEPort: this.$route.query.iEPort,
        bizNo: this.$route.query.bizNo,
      }
    },
    isNASHA () {
      return this.$route.query.iEPort === '5166'
    },
    // 是否显示“保税核注清单”
    isBondedCheckList () {
      // return (this.$route.query.sceneType || '').indexOf('一般贸易') < 0
      return !['1', '4'].includes(this.$route.query.sceneType)
    },
  },
  methods: {
    handlePrint () {
      this.$confirm('将直接打印（使用系统默认打印机），不再提供打印设置！', '直接打印', {
        confirmButtonText: '直接打印',
        type: 'warning',
      }).then(() => {
        this.$refs.vcLodopPrint.print()
      }).catch(_ => _)
    },
    handleBack () {
      this.$router.push({
        path: '/entry/ExportService',
      })
    },
    handleDownload () {
      this.loadingDownload = true
      this.$refs.vcLodopPrint.downloadPDFByApi(this.queryD.bizNo).finally(() => {
        this.loadingDownload = false
      })
    },
  },
  mounted () {
    /* webpackChunkName: "lodopPrintCss" */
    /* webpackMode: "lazy" */
    import('@/styles/dart/prints.scss').then(res => {
      this.pageEntryCss += res.default[0][1]
    })
    this.selectedPages = ['2', '5']
    if (!this.isNASHA) {
      this.selectedPages.push('1', '3')
    }
    if (this.isBondedCheckList) {
      this.selectedPages.push('4')
    }
  },
}
</script>
