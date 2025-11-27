<template>
  <print-page :horizontal="true" ref="printPage">
    <table class="print-table" borderthin="true" border="0">
      <col width="32"/>
      <col width="62"/>
      <col width="62"/>
      <col width="100"/>
      <col width=""/>
      <col width="32"/>
      <col width="79"/>
      <col width="79"/>
      <col width="79"/>
      <col width="79"/>
      <col width="79"/>
      <col width="79"/>
      <col width="79"/>
      <tr class="noBorder" height="69" style='height:51.75pt;'>
        <td align="center" colspan="13" class="print-page-title"><b>料件耗用汇总表</b></td>
      </tr>
      <tr class="noBorder" height="20" style='height:15.00pt;'>
        <th class="noBorder" colspan="3" style="text-align:left"><b>手册编号:</b>&nbsp;{{data.emlNo}}</th>
        <th class="noBorder" colspan="2" style="text-align:left">进口合同号:&nbsp;{{data.impCtrtNo}}</th>
        <th class="noBorder" colspan="5" style="text-align:left">企业名称:&nbsp;{{data.copName}}({{data.copCode}})</th>
        <th class="noBorder" colspan="3" style="text-align:right"><b>申报日期</b>：<b>从</b>&nbsp;{{data.dclTimeStart || '--'}}&nbsp;<b>至</b>&nbsp;{{data.dclTimeEnd || '--'}}</th>
      </tr>
      <tr height="22" style='height:16.50pt;'>
        <th align="center"><b>手册序号</b></th>
        <th align="center"><b>商品料号</b></th>
        <th align="center"><b>商品编码</b></th>
        <th align="center"><b>商品名称</b></th>
        <th align="center"><b>规格型号</b></th>
        <th align="center"><b>申报单位</b></th>
        <th align="center"><b>出口总耗料</b></th>
        <th align="center"><b>直接出口耗料</b></th>
        <th align="center"><b>转厂出口耗料</b></th>
        <th align="center"><b>退换进口耗料</b></th>
        <th align="center"><b>退换出口耗料</b></th>
        <th align="center"><b>成品放弃耗料</b></th>
        <th align="center"><b>成品减免耗料</b></th>
      </tr>
      <tr v-for="(item, index) in data.list" :key="index">
        <td align="center">{{item.imgGdsSeqno}}</td>
        <td align="center">{{item.imgGdsMtno}}</td>
        <td align="center">{{item.imgGdecd}}</td>
        <td>{{item.imgGdsNm}}</td>
        <td>{{item.imgGdsSpcfModelDesc}}</td>
        <td align="center">{{item.imgDclUnitNm}}</td>
        <td>{{item.exgExpendQty}}</td>
        <td>{{item.directExpQty}}</td>
        <td>{{item.transExpQty}}</td>
        <td>{{item.replaceImpQty}}</td>
        <td>{{item.replaceExgQty}}</td>
        <td>{{item.giveUpQty}}</td>
        <td>{{item.reductQty}}</td>
      </tr>
    </table>
  </print-page>
</template>
<script>
import PrintPage from '@/components/PrintPage'
export default {
  name: 'ImgPrintPage',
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
