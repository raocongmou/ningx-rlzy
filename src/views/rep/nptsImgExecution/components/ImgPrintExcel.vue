<template>
  <div class="full-print-preview">
    <table border="1px" cellpadding="0" cellspacing="0" style='word-break: break-all;width: 1800px;color:#000;font-size: 10pt;font-family: \5B8B\4F53;border-collapse:collapse;table-layout:fixed;'>
      <col width="88"/>
      <col width="48"/>
      <col width="58"/>
      <col width="58"/>
      <col width="58"/>
      <col width="58"/>
      <col width="100"/>
      <col width="58"/>
      <col width="58"/>
      <col width="40"/>
      <col span="9"/>
      <col width="58"/>
      <col span="3"/>
      <col width="58"/>
      <col span="2"/>
      <col width="51"/>
      <col span="3"/>
      <tr height="55" style='height:41.25pt;'>
        <td align="center" height="55" colspan="18" style='border:none;font-size: 18pt;height:41.25pt;width:812.25pt;'><b>料件执行情况表(数量)</b></td>
      </tr>
      <tr height="17" style='height:12.75pt;'>
        <td colspan="9" style='border-right:none;border-bottom:none;'><b>企业名称：{{data.copName}}({{data.copCode}})</b></td>
        <td colspan="9" style='border-right:none;border-bottom:none;'><b>申报日期: 从&nbsp;{{data.dclTimeStart}}&nbsp;到&nbsp;{{data.dclTimeEnd}}</b></td>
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
  </div>
</template>
<script>
export default {
  name: 'ImgPrintExcel',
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

<style scoped>
  .full-print-preview {
    width: 100%;
    max-height: 400px;
    overflow-x: scroll;
  }
</style>
