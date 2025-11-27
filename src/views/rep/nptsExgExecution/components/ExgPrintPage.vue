<template>
  <print-page :horizontal="true" ref="printPage">
    <table class="print-table" borderthin="true" border="0">
      <col width="4"/>
      <col width="3"/>
      <col width="3"/>
      <col width="3"/>
      <col width="3"/>
      <col width="3"/>
      <col width="5"/>
      <col width="3"/>
      <col width="3"/>
      <col width="3"/>
      <col width="3"/>
      <col width="3"/>
      <col width="3"/>
      <col width="3"/>
      <col width="3"/>
      <col width="3"/>
      <col width="3"/>
      <col width="3"/>
      <tr class="noBorder" height="55" style='height:41.25pt;'>
        <td align="center" height="55" colspan="18" class="print-page-title"><b>成品执行情况表(数量)</b></td>
      </tr>
      <tr class="noBorder" height="17" style='height:12.75pt;'>
        <td colspan="9"><b>企业名称：{{data.copName}}({{data.copCode}})</b></td>
        <td colspan="9" align="right"><b>申报日期: 从&nbsp;{{data.dclTimeStart || '--'}}&nbsp;到&nbsp;{{data.dclTimeEnd || '--'}}</b></td>
      </tr>
      <tr height="41" style='height:30.75pt;'>
        <td align="center"><b>手册编号</b></td>
        <td align="center"><b>合同号</b></td>
        <td align="center"><b>手册序号</b></td>
        <td align="center"><b>商品料号</b></td>
        <td align="center"><b>商品编码</b></td>
        <td align="center"><b>商品名称</b></td>
        <td align="center"><b>规格型号</b></td>
        <td align="center"><b>备案数量</b></td>
        <td align="center"><b>申报单位</b></td>
        <td align="center"><b>出口总数量</b></td>
        <td align="center"><b>直接出口数量</b></td>
        <td align="center"><b>转厂出口数量</b></td>
        <td align="center"><b>退厂返工数量</b></td>
        <td align="center"><b>返工复出数量</b></td>
        <td align="center"><b>成品减免数量</b></td>
        <td align="center"><b>可出口数量</b></td>
        <td align="center"><b>出口比率(%)</b></td>
      </tr>
      <tr height="41" style='height:30.75pt;' :key="index" v-for="(item, index) in data.list">
        <td align="center">{{data.emlNo}}</td>
        <td align="center">{{data.expCtrtNo}}</td>
        <td align="center">{{item.gdsSeqno}}</td>
        <td align="center">{{item.gdsMtno}}</td>
        <td>{{item.gdecd}}</td>
        <td>{{item.gdsNm}}</td>
        <td>{{item.endprdGdsSpcfModelDesc}}</td>
        <td>{{item.dclQty}}</td>
        <td align="center">{{item.dclUnitnm}}</td>
        <td>{{item.expTotalQty}}</td>
        <td>{{item.directExpQty}}</td>
        <td>{{item.transExpQty}}</td>
        <td>{{item.retreatQty}}</td>
        <td>{{item.reWorkQty}}</td>
        <td>{{item.giveUpQty}}</td>
        <td>{{item.reductQty}}</td>
        <td>{{item.exportableQty}}</td>
        <td align="center">{{item.exportRatio | fixed5}}</td>
      </tr>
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
        expCtrtNo: '', // 合同号
        dclTimeStart: '', // 申报开始时间查询条件
        dclTimeEnd: '', // 申报结束时间查询条件
        list: [] // 列表数据
      }),
    },
  },
}
</script>
