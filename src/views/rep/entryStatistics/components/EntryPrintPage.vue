<template>
  <print-page :horizontal="true" ref="printPage">
    <table class="print-table" borderthin="true" border="0" style="font-size: 6pt;">
      <!-- <colgroup>
        <col width="4">
        <col width="4">
        <col width="4" span="2">
        <col width="4">
        <col width="4">
        <col width="4">
        <col width="4">
        <col width="4">
        <col width="4">
        <col width="4">
        <col width="10">
        <col width="8">
        <col width="4">
        <col width="">
        <col width="4">
        <col width="9" span="2">
        <col width="4">
        <col width="9" span="2">
        <col width="4">
        <col width="9" span="2">
        <col width="4">
        <col width="4">
      </colgroup> -->
      <tr class="noBorder" height="55" style='height:41.25pt;'>
        <td align="center" height="55" colspan="56" class="print-page-title"><b>报关单统计表</b></td>
      </tr>
      <tr class="noBorder" height="17" style='height:12.75pt;'>
        <td colspan="28"><b>企业名称：{{data.copName}}({{data.copCode}})</b></td>
        <td colspan="28" align="right"><b>申报日期: 从&nbsp;{{data.decTimeStart || '--'}}&nbsp;到&nbsp;{{data.decTimeEnd || '--'}}</b></td>
      </tr>
      <tr>
        <td>核注清单号</td>
        <td>企业内部编号</td>
        <td>申报日期</td>
        <td>进出口日期</td>
        <td>预录入号</td>
        <td>海关编号</td>
        <td>进出口标志</td>
        <td>报关单位</td>
        <td>申报地海关</td>
        <td>许可证编号</td>
        <td>监管方式</td>
        <td>出入境口岸</td>
        <td>备案号</td>
        <td>合同协议号</td>
        <td>贸易国</td>
        <td>运输方式</td>
        <td>运输工具名称</td>
        <td>提运单号</td>
        <td>包装种类</td>
        <td>件数</td>
        <td>其他事项确认</td>
        <td>航次号</td>
        <td>启运国/运抵国</td>
        <td>征免性质</td>
        <td>成交方式</td>
        <td>运费|币制</td>
        <td>运费|数值</td>
        <td>运费|率/单价/总价</td>
        <td>保费|币制</td>
        <td>保费|数值</td>
        <td>保费|率/总价</td>
        <td>杂费|币制</td>
        <td>杂费|数值</td>
        <td>杂费|率/总价</td>
        <td>备注</td>
        <td>毛重(KG)</td>
        <td>净重(KG)</td>
        <td>集装箱号</td>
        <td>序号</td>
        <td>备案序号</td>
        <td>商品名称</td>
        <td>商品编码</td>
        <td>规格型号</td>
        <td>成交数量</td>
        <td>成交单位</td>
        <td>币制</td>
        <td>成交单价</td>
        <td>成交金额</td>
        <td>法定第一数量</td>
        <td>法定第一单位</td>
        <td>法定第二数量</td>
        <td>法定第二单位</td>
        <td>最终目的国</td>
        <td>原产国</td>
        <td>境内货源地</td>
        <!--<td>原币币制</td>
        <td>原币总金额</td>-->
        <td>版本号</td>
      </tr>
      <tr v-for="(item, index) in data.list" :key="index">
        <td>{{item.seqNo}}</td>
        <td>{{item.etpsInnerInvtNo}}</td>
        <td>{{item.decTime}}</td>
        <td>{{item.ieDate}}</td>
        <td>{{item.preEntryId}}</td>
        <td>{{item.entryId}}</td>
        <td>{{item.ieFlag}}</td>
        <td>{{item.agentName}}</td>
        <td>{{item.customMaster}}</td>
        <td>{{item.licenseNo}}</td>
        <td>{{item.tradeMode}}</td>
        <td>{{item.iePort}}</td>
        <td>{{item.manualNo}}</td>
        <td>{{item.contrNo}}</td>
        <td>{{item.tradeAreaCode}}</td>
        <td>{{item.trafMode}}</td>
        <td>{{item.trafName}}</td>
        <td>{{item.billNo}}</td>
        <td>{{item.wrapType}}</td>
        <td>{{item.packNo}}</td>
        <td>{{item.promiseItems}}</td>
        <td>{{item.voyageNumber}}</td>
        <td>{{item.tradeCountry}}</td>
        <td>{{item.cutMode}}</td>
        <td>{{item.transMode}}</td>
        <td>{{item.feeCurr}}</td>
        <td>{{item.feeRate}}</td>
        <td>{{item.feeCode}}</td>
        <td>{{item.insurCurr}}</td>
        <td>{{item.insurRate}}</td>
        <td>{{item.insurCode}}</td>
        <td>{{item.otherCurr}}</td>
        <td>{{item.otherRate}}</td>
        <td>{{item.otherCode}}</td>
        <td>{{item.noteS}}</td>
        <td>{{item.grossWet}}</td>
        <td>{{item.netWet}}</td>
        <td>{{item.containerNo}}</td>
        <td>{{item.goodNo}}</td>
        <td>{{item.contrItem}}</td>
        <td>{{item.goodName}}</td>
        <td>{{item.codeTS}}</td>
        <td>{{item.goodModel}}</td>
        <!--<td>{{item.goodQtyAndGUnit}}</td>-->
        <td>{{item.goodQty}}</td>
        <td>{{item.goodUnit}}</td>
        <td>{{item.originTradeCurr}}</td>
        <td>{{item.declPrice}}</td>
        <td>{{item.declTotal}}</td>
        <td>{{item.firstQty}}</td>
        <td>{{item.firstUnit}}</td>
        <td>{{item.secondQty}}</td>
        <td>{{item.secondUnit}}</td>
        <td>{{item.destinationCountry}}</td>
        <td>{{item.originCountry}}</td>
        <td>{{item.districtName}}</td>
        <!-- <td>{{item.originTradeCurr}}</td>
        <td>{{item.originTotalAmount}}</td> -->
        <td>{{item.exgVersion}}</td>
      </tr>
      <tr class="noBorder" height="17" style='height:12.75pt;'>
        <td colspan="12"><b>份数：{{data.total}}</b></td>
        <td colspan="12"><b>件数： {{data.sumPackNo}}</b></td>
        <td colspan="12"><b>毛重合计(KG)： {{data.sumGrossWt}}</b></td>
        <td colspan="12"><b>净重合计(KG)： {{data.sumNetWt}}</b></td>
      </tr>
    </table>
  </print-page>
</template>
<script>
import PrintPage from '@/components/PrintPage'
export default {
  name: 'EntryPrintPage',
  components: {
    PrintPage
  },
  data () {
    return {}
  },
  props: {
    data: {
      type: Object,
      default: () => ({
        copName: '', // 企业名称
        copCode: '', // 企业海关编码
        decTimeStart: '', // 申报开始时间
        decTimeEnd: '', // 申报结束时间
        list: [] // 列表数据
      }),
    },
  },
}
</script>
