<template>
  <lodop-print-page v-loading="loading">
    <div class="lodop-print-page--page-container-info">
      <div class="top-title">柜在场信息查看</div>
      <table borderthin="true" cellspacing="0" cellpadding="0" border="0" width="100%" style="table-layout: fixed">
        <colgroup>
          <col width="14">
          <col align="center" width="36">
          <col align="center" width="22">
          <col align="center" width="59">
          <col align="center" width="30">
          <col align="center" width="29">
        </colgroup>
        <thead>
        <tr>
          <td align="center">序号</td>
          <td align="center">柜号</td>
          <td align="center">是否在场</td>
          <td align="center">船期</td>
          <td align="center">箱主</td>
          <td align="center">箱型是否匹配</td>
        </tr>
        </thead>
        <tbody>
        <tr v-for="(item, index) in listD" :key="index">
          <td align="center">{{index + 1}}</td>
          <td align="center">{{item.containerNo}}</td>
          <td align="center">{{item.isInArea}}</td>
          <td align="center">{{item.shippingDate}}</td>
          <td align="center">{{item.boxOwner}}</td>
          <td align="center">{{item.isMatchingSize}}</td>
        </tr>
        </tbody>
      </table>
    </div>
  </lodop-print-page>
</template>
<script>
import LodopPrintPage from '@/components/LodopPrint/LodopPrintPage'
import { getContainsInfoBySeqNo } from '@/api/entry/exportServicePrint'

export default {
  name: 'PageContainerInfo',
  components: {
    LodopPrintPage,
  },
  props: {
    param: {
      type: Object,
      default: () => ({ seqNo: '', oid: '' }),
    },
  },
  data () {
    return {
      loading: false,
      listD: [],
    }
  },
  watch: {
    param () {
      this.fetchData()
    },
  },
  methods: {
    fetchData () {
      this.loading = true
      getContainsInfoBySeqNo(this.param.seqNo).then(res => {
        this.listD = res.data
      }).finally(() => {
        this.loading = false
      })
    },
  },
  created () {
    this.fetchData()
  },
}
</script>
