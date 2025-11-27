<template>
  <print-page :horizontal="true" ref="printPage">
    <table class="print-table" borderthin="true" border="0">
      <col width="30">
      <col width="">
      <col width="">
      <col width="19">
      <col width="73">
      <col width="73">
      <col width="73">
      <col width="75" span="2" >
      <col width="49">
      <col width="30">
      <col width="">
      <col width="">
      <col width="19">
      <col width="80" span="3">
      <col width="40">
      <tr class="noBorder" height="69" style="height:51.75pt;">`
          <th align="center" colspan="18" class="print-page-title"><b>成品/料件执行情况表</b></th>
      </tr>
      <tr height="24">
        <th align="center" colspan="18" class="noBorder" style="font-size:12pt;">{{data.copName}}({{data.copCode}})</th>
      </tr>
      <tr height="25" style="font-size:10pt;">
        <th class="noBorder" colspan="4" height="25" style="height:18.75pt">手册编号:{{data.emlNo}}</th>
        <th class="noBorder" style = "text-align:right">进口合同号:</th>
        <th class="noBorder" colspan="3" style = "text-align:left">{{data.list[0].impCtrtNo}}</th>
        <th class="noBorder" colspan="3">统计币制:美元</th>
        <th class="noBorder"></th>
        <th class="noBorder" colspan="6" style="text-align:right"><b>申报日期</b>：<b>从</b>&nbsp;{{data.dclTimeStart || '--'}}&nbsp;<b>至</b>&nbsp;{{data.dclTimeEnd || '--'}}</th>
      </tr>
      <tr height="30"  align = "center">
        <th rowspan="2" width="35" height="58">手册序号</th>
        <th rowspan="2" width="124">料件名称</th>
        <th rowspan="2" width="124">料件规格型号</th>
        <th rowspan="2" width="19">单位</th>
        <th width="78">备案数量</th>
        <th width="80">进口总数</th>
        <th width="68">余料转入</th>
        <th width="80">总耗用量</th>
        <th width="80">余料数量</th>
        <th width="49">达成率</th>
        <th rowspan="2" width="35">手册序号</th>
        <th rowspan="2" width="124">成品名称</th>
        <th rowspan="2" width="124">成品规格型号</th>
        <th rowspan="2" width="19">单位</th>
        <th width="80">备案数量</th>
        <th width="80">出口总数</th>
        <th width="80">备案金额</th>
        <th rowspan="2" width="47">达成率</th>
      </tr>
      <tr height="30"  align = "center">
        <th width="78">进口余量</th>
        <th width="78">剩余库存</th>
        <th width="78">国内采购</th>
        <th width="78">损耗量</th>
        <th width="78">余料转出</th>
        <th width="78">用料率</th>
        <th width="78">出口余量</th>
        <th width="78">出口金额</th>
        <th width="78">余量金额</th>
      </tr>
      <slot v-for="(item, index) in data.list">
        <tr height="30" :key="index + a">
          <td rowspan="2"  align = "center">{{item.imgGdsSeqno}}</td>
          <td rowspan="2">{{item.imgGdsNm}}</td>
          <td rowspan="2" align = "center">{{item.imgGdsSpcfModelDesc}}</td>
          <td rowspan="2" align = "center">{{item.imgDclUnitNm}}</td>
          <td align="right" style="border-bottom:solid 1px #DCDCDC">{{item.imgDclQtyTotal}}</td>
          <td align="right" style="border-bottom:solid 1px #DCDCDC">{{item.importDclQtyTotal}}</td>
          <td align="right" style="border-bottom:solid 1px #DCDCDC">{{item.cloutImpQty}}</td>
          <td align="right" style="border-bottom:solid 1px #DCDCDC">{{item.exgExpendQty}}</td>
          <td align="right" style="border-bottom:solid 1px #DCDCDC">{{item.cloutQty}}</td>
          <td align="right" style="border-bottom:solid 1px #DCDCDC">{{item.imgReachRate}}</td>
          <td rowspan="2"  align = "center">{{item.exgGdsSeqno}}</td>
          <td rowspan="2">{{item.exgGdsNm}}</td>
          <td rowspan="2" align = "center">{{item.exgGdsSpcfModelDesc}}</td>
          <td rowspan="2" align = "center">{{item.exgDclUnitNm}}</td>
          <td align="right" style="border-bottom:solid 1px #DCDCDC">{{item.exgDclQtyTotal}}</td>
          <td align="right" style="border-bottom:solid 1px #DCDCDC">{{item.exportDclQtyTotal}}</td>
          <td align="right" style="border-bottom:solid 1px #DCDCDC">{{item.exgDclUprcAmt}}</td>
          <td align="right" rowspan="2">{{item.exgReachRatio}}</td>
        </tr>
        <tr height="30" :key="index + b">
          <td align="right" style="border-top:none">{{item.canImpQty}}</td>
          <td align="right" style="border-top:none">{{item.stockQty}}</td>
          <td align="right" style="border-top:none">{{item.purchaseQty}}</td>
          <td align="right" style="border-top:none">{{item.wastage}}</td>
          <td align="right" style="border-top:none">{{item.cloutExpQty}}</td>
          <td align="right" style="border-top:none">{{item.materialRate}}</td>
          <td align="right" style="border-top:none">{{item.exgMarginQty}}</td>
          <td align="right" style="border-top:none">{{item.exportDclUprcAmt}}</td>
          <td align="right" style="border-top:none">{{item.exgMarginAmt}}</td>
        </tr>
      </slot>
    </table>
  </print-page>
</template>
<script>
import PrintPage from '@/components/PrintPage'
export default {
  name: 'ExgPrintExcel',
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
        emlNo: '', // 手册编号
        copName: '', // 企业名称
        copCode: '', // 企业海关编码
        impCtrtNo: '', // 合同号
        dclTimeStart: '', // 申报开始时间查询条件
        dclTimeEnd: '', // 申报结束时间查询条件
        list: [] // 列表数据
      }),
    },
  },
}
</script>
