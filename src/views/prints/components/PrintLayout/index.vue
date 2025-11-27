<template>
  <lodop-print
    ref="vcLodopPrint"
    class="print-wrapper"
    :print-css="printCss"
  >
    <header class="print-header">
      <div class="print-title-bar d-flex justify-content-between">
        <div class="tool">
          <el-button
            title="返回"
            class="tool-item"
            type="text"
            icon="el-icon-back"
            @click="$router.back()"
          />
          <span class="tit">|&emsp;打印预览</span>
        </div>
        <div class="action">
          <!--<el-button @click="$refs.vcLodopPrint.preview(1)">打印预览（纵）</el-button>
          <el-button @click="$refs.vcLodopPrint.preview(2)">打印预览（横）</el-button>-->
          <el-button
            class="action-item"
            title="导出PDF"
            icon="el-icon-download"
            type="text"
            :loading="loadingDownload"
            @click="handleDownloadPDF"
          />
          <el-button type="text" class="tool-item" @click="handleActionChange('print')" title="打印">
            <svg-icon icon-class="print"></svg-icon>
          </el-button>
        </div>
      </div>
      <toolbar :defaultForm="defaultForm"
               @change="handleFormChange"
               @sizeChange="handleSizeChange"></toolbar>
    </header>
    <app-main ref="pageBox">
      <slot></slot>
    </app-main>
  </lodop-print>
</template>

<script>
import LodopPrint from '@/components/LodopPrint'
import { Toolbar, AppMain } from './components'

export default {
  name: 'PrintLayout',
  components: {
    LodopPrint,
    Toolbar,
    AppMain
  },
  props: {
    defaultForm: Object,
    fileName: String,
  },
  data () {
    return {
      contentZoom: 1,
      printCss: '',
      loadingDownload: false,
    }
  },
  methods: {
    handleFormChange (v) {
      this.$emit('formChange', v)
    },
    handleSizeChange (v) {
      this.$refs.pageBox.pageGo(this.$store.getters.printPagination.current)
    },
    handleActionChange (v) {
      if (this.$listeners['actionChange']) {
        this.$emit('actionChange', v)
      } else {
        this.$confirm('将直接打印（使用系统默认打印机），不再提供打印设置！', '直接打印', {
          confirmButtonText: '直接打印',
          type: 'warning',
        }).then(() => {
          this.$refs.vcLodopPrint.print()
        }).catch(_ => _)
      }
    },
    handleDownloadPDF () {
      this.loadingDownload = true
      this.$refs.vcLodopPrint.downloadPDFByApi(this.fileName || new Date().getTime()).finally(() => {
        this.loadingDownload = false
      })
    },
    handleShortcut (v) {
      switch (v) {
        case 'in':
          this.contentZoom += 0.1
          break
        case 'out':
          this.contentZoom -= 0.1
          break
      }
    },
  },
  created () {
    /* webpackChunkName: "lodopPrintCss" */
    /* webpackMode: "lazy" */
    import('@/styles/dart/prints.scss').then(res => {
      this.printCss += res.default[0][1]
    })
  },
}
</script>
