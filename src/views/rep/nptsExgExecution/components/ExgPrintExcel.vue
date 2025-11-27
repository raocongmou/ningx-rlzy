<template>
  <div class="full-print-preview">
    <table border="1px" cellpadding="0" cellspacing="0" style='width:100%;word-break: break-all;color:#000;font-size: 10pt;font-family: \5B8B\4F53;border-collapse:collapse;table-layout:fixed;'>
      <col width="92"/>
      <col width="60"/>
      <col width="30"/>
      <col width="73"/>
      <col width="80"/>
      <col width="68"/>
      <col width="80"/>
      <col width="45"/>
      <col width="40"/>
      <col width="58"/>
      <col width="56"/>
      <col width="59"/>
      <col width="61"/>
      <col width="62"/>
      <col width="60"/>
      <col width="59"/>
      <col width="60"/>
      <col width="58"/>
      <tr height="55" style='height:41.25pt;'>
        <td align="center" height="55" colspan="18" style='border:none;font-size: 18pt;height:41.25pt;width:812.25pt;'><b>成品执行情况表(数量)</b></td>
      </tr>
      <tr height="17" style='height:12.75pt;'>
        <td colspan="9" style='border-right:none;border-bottom:none;'><b>企业名称：{{data.copName}}({{data.copCode}})</b></td>
        <td colspan="9" style='border-right:none;border-bottom:none;'><b>申报日期: 从&nbsp;{{data.dclTimeStart}}&nbsp;到&nbsp;{{data.dclTimeEnd}}</b></td>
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
  </div>
</template>
<script>
export default {
  name: 'ExgPrintExcel',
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
    }
  },
  data () {
    return {}
  }
}
</script>
