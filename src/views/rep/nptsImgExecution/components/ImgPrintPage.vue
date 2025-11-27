<template>
  <print-page :horizontal="true" ref="printPage">
    <table class="print-table" borderthin="true" border="0">
      <col width="50"/>
      <col width="48"/>
      <col width="40"/>
      <col width="40"/>
      <col width="40"/>
      <col width="40"/>
      <col width="40"/>
      <col width="40"/>
      <col width="40"/>
      <col width="40"/>
      <col span="9"/>
      <col width="40"/>
      <col span="3"/>
      <col width="58"/>
      <col span="2"/>
      <col width="51"/>
      <col span="3"/>
      <tr class="noBorder" height="69" style='height:51.75pt;'>
        <td align="center" colspan="29" class="print-page-title"><b>料件执行情况表</b></td>
      </tr>
      <tr class="noBorder" height="20" style='height:15.00pt;'>
        <td colspan="9"><b>企业名称：</b>&nbsp;{{data.copName}}({{data.copCode}})</td>
        <td></td>
        <td colspan="19" align="right"><b>申报日期</b>：<b>从</b>&nbsp;{{data.dclTimeStart || '--'}}&nbsp;<b>至</b>&nbsp;{{data.dclTimeEnd || '--'}}</td>
      </tr>
      <tr height="22" style='height:16.50pt;'>
        <td align="center" rowspan="2"><b>手册编号</b></td>
        <td align="center" rowspan="2"><b>合同号</b></td>
        <td align="center" rowspan="2"><b>手册序号</b></td>
        <td align="center" rowspan="2"><b>商品料号</b></td>
        <td align="center" rowspan="2"><b>商品编码</b></td>
        <td align="center" rowspan="2"><b>商品名称</b></td>
        <td align="center" rowspan="2"><b>规格型号</b></td>
        <td align="center" rowspan="2"><b>备案数量</b></td>
        <td align="center" rowspan="2"><b>申报单位</b></td>
        <td align="center" rowspan="2"><b>进口总数量</b></td>
        <td align="center" colspan="9"><b>进口</b></td>
        <td align="center" colspan="4"><b>出口</b></td>
        <td align="center" rowspan="2"><b>其他</b></td>
        <td align="center" rowspan="2"><b>库存调整数量(+)</b></td>
        <td align="center" rowspan="2"><b>库存调整数量(-)</b></td>
        <td align="center" rowspan="2"><b>成品总耗用数量</b></td>
        <td align="center" rowspan="2"><b>损耗量</b></td>
        <td align="center" rowspan="2"><b>余料数量</b></td>
        <td align="center" rowspan="2"><b>可进口数量</b></td>
        <td align="center" rowspan="2"><b>进口比率(%)</b></td>
      </tr>
      <tr height="65" style='height:48.75pt;'>
        <td align="center" width="40"><b>直接进口数量</b></td>
        <td align="center" width="40"><b>转厂进口数量</b></td>
        <td align="center" width="40"><b>余料转入数量</b></td>
        <td align="center" width="40"><b>料件退换进口数量</b></td>
        <td align="center" width="40"><b>内销料件数量</b></td>
        <td align="center" width="40"><b>料件放弃数量</b></td>
        <td align="center" width="40"><b>后续补税数量</b></td>
        <td align="center" width="40"><b>边角料内销数量</b></td>
        <td align="center" width="40"><b>其它进口数量</b></td>
        <td align="center" width="40"><b>料件复出数量</b></td>
        <td align="center" width="40"><b>余料转出数量</b></td>
        <td align="center" width="40"><b>料件退换出口数量</b></td>
        <td align="center" width="40"><b>边角料复出数量</b></td>
      </tr>
      <tr v-for="(item, index) in data.list" :key="index">
        <td align="center">{{data.emlNo}}</td>
        <td>{{data.expCtrtNo}}</td>
        <td align="center">{{item.gdsSeqno}}</td>
        <td align="center">{{item.gdsMtno}}</td>
        <td>{{item.gdecd}}</td>
        <td>{{item.gdsNm}}</td>
        <td>{{item.endprdGdsSpcfModelDesc}}</td>
        <td>{{item.dclQty}}</td>
        <td align="center">{{item.dclUnitnm}}</td>
        <td>{{item.impTotalQty}}</td>
        <td>{{item.directImpQty}}</td>
        <td>{{item.transImpQty}}</td>
        <td>{{item.cloutImpQty}}</td>
        <td>{{item.replaceImpQty}}</td>
        <td>{{item.insaleQty}}</td>
        <td>{{item.backOutQty}}</td>
        <td>{{item.followUpQty}}</td>
        <td>{{item.leftoverInsaleQty}}</td>
        <td>{{item.bondInGoodsQty}}</td>
        <td>{{item.returnOfMaterial}}</td>
        <td>{{item.cloutExpQty}}</td>
        <td>{{item.replaceExpQty}}</td>
        <td>{{item.leftoverReturn}}</td>
        <td>{{item.otherQty}}</td>
        <td>{{item.stockControlQty}}</td>
        <td>{{item.stockControlQtySub}}</td>
        <td>{{item.exgExpendQty}}</td>
        <td>{{item.wastage}}</td>
        <td>{{item.cloutQty}}</td>
        <td>{{item.canImpQty}}</td>
        <td>{{item.imRatio}}</td>
      </tr>
    </table>
  </print-page>
</template>
<script>
import PrintPage from '@/components/PrintPage'
export default {
  name: 'ImgPrintExcel',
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
        expCtrtNo: '', // 合同号
        dclTimeStart: '', // 申报开始时间查询条件
        dclTimeEnd: '', // 申报结束时间查询条件
        list: [] // 列表数据
      }),
    },
  },
}
</script>
