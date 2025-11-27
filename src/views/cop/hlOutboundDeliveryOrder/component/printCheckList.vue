<template>
  <div>
    <div class="page-btnbar">
      <el-button @click="handleBack" icon="el-icon-back">返回</el-button>
      <el-button type="primary" @click="handlePrint" title="打印">
        <svg-icon icon-class="print"></svg-icon>
      </el-button>
    </div>
    <lodop-print
    ref="vcLodopPrint"
    title="进出口服务打印"
    class="print-wrapper print-wrapper--lodop-print"
    :print-css="pageEntryCss">
      <BondedCheckList :infoD="infoD" :invdtList="invdtList" :invDecDtList="invDecDtList" ref="BondedCheckList"></BondedCheckList>
    </lodop-print>
  </div>
</template>
<script>
import LodopPrint from '@/components/LodopPrint'
import BondedCheckList from './BondedCheckList'
import { jmInvExport } from '@/api/cop/hlOutboundDeliveryOrder'
export default {
  data () {
    return {
      pageEntryCss: '',
      infoD: {},
      invdtList: [],
      invDecDtList: [],
    }
  },
  components: { LodopPrint, BondedCheckList },
  methods: {
    getData (params) {
      jmInvExport(params).then(res => {
        this.infoD = res.data
        this.invdtList = res.data.invdtList || []
        this.invDecDtList = res.data.invDecDtList || []
      })
    },
    handlePrint () {
      this.$refs.vcLodopPrint.preview(2)
      /* this.$confirm('将直接打印（使用系统默认打印机），不再提供打印设置！', '直接打印', {
        confirmButtonText: '直接打印',
        type: 'warning',
      }).then(() => {
        this.$refs.vcLodopPrint.print()
      }).catch(_ => _) */
    },
    handleBack () {
      this.$emit('back')
    }
  },
  mounted () {
    import('@/styles/dart/prints.scss').then(res => {
      this.pageEntryCss += res.default[0][1]
    })
  }
}
</script>
<style lang="scss" scoped>
.page-btnbar {
  display: flex;
  justify-content: space-between;
}
</style>
